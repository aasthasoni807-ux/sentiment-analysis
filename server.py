from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
# Enable CORS for all routes so the browser can make requests to our local API
CORS(app)

# Load the trained model pipeline
try:
    pipeline = joblib.load("sentiment_model.joblib")
    print("Model loaded successfully. Ready for inference!")
except FileNotFoundError:
    print("Warning: 'sentiment_model.joblib' not found. Please train the model before running the server.")
    pipeline = None

@app.route('/api/ping', methods=['GET'])
def ping():
    """Simple status check to let the UI know the AI server is online."""
    return jsonify({
        "status": "online",
        "model": "scikit-learn LogisticRegression (TF-IDF)"
    }), 200

@app.route('/api/analyze', methods=['POST'])
def analyze():
    if not pipeline:
        return jsonify({"error": "Model is not trained/loaded on the server."}), 503

    data = request.get_json()
    if not data or 'text' not in data:
        return jsonify({"error": "No text field provided."}), 400

    text = data['text']
    if not text.strip():
        return jsonify({
            "sentiment": "neutral",
            "confidence": 0.0,
            "probabilities": {},
            "top_features": []
        })

    # Run inference
    prediction = pipeline.predict([text])[0]
    
    # Calculate probabilities
    proba = pipeline.predict_proba([text])[0]
    classes = pipeline.classes_
    
    prob_dict = {str(c): float(p) for c, p in zip(classes, proba)}
    confidence = float(prob_dict[prediction] * 100)

    # Calculate Feature Contribution Analysis (Why did the AI pick this?)
    vectorizer = pipeline.named_steps['tfidf']
    classifier = pipeline.named_steps['classifier']
    
    feature_names = vectorizer.get_feature_names_out()
    class_idx = list(classifier.classes_).index(prediction)
    coefs = classifier.coef_[class_idx]
    
    # Vectorize the input text
    tfidf_vector = vectorizer.transform([text])
    non_zero_indices = tfidf_vector.nonzero()[1]
    
    feature_scores = []
    for idx in non_zero_indices:
        feature_name = feature_names[idx]
        tfidf_val = tfidf_vector[0, idx]
        coef_val = coefs[idx]
        
        # Impact is TF-IDF frequency * model coefficient weight
        impact = float(tfidf_val * coef_val)
        
        # We only return significant features
        if abs(impact) > 0.01:
            feature_scores.append({
                "word": feature_name,
                "score": impact
            })
            
    # Sort by absolute impact descending and limit to top 15 words
    feature_scores.sort(key=lambda x: abs(x["score"]), reverse=True)
    top_features = feature_scores[:15]

    return jsonify({
        "sentiment": prediction,
        "confidence": confidence,
        "probabilities": prob_dict,
        "top_features": top_features
    }), 200

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
