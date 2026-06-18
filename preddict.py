import sys
import joblib

def predict_sentiment(text):
    try:
        pipeline = joblib.load("sentiment_model.joblib")
    except FileNotFoundError:
        print("Error: Trained model 'sentiment_model.joblib' not found. Please run 'train_model.py' first.")
        sys.exit(1)

    # Predict class
    prediction = pipeline.predict([text])[0]
    
    # Calculate probabilities
    proba = pipeline.predict_proba([text])[0]
    classes = pipeline.classes_
    
    prob_dict = {c: p for c, p in zip(classes, proba)}
    confidence = prob_dict[prediction] * 100
    
    print(f"\nText: '{text}'")
    print(f"Predicted Sentiment: {prediction.upper()} (Confidence: {confidence:.2f}%)")
    print("Class Probabilities:")
    for c, p in prob_dict.items():
        print(f"  - {c}: {p*100:.2f}%")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python predict.py \"your text message here\"")
        sys.exit(1)
        
    input_text = " ".join(sys.argv[1:])
    predict_sentiment(input_text)
