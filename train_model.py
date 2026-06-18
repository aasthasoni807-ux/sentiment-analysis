import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report
import joblib

# Make sure dataset.csv exists
if not os.path.exists("dataset.csv"):
    print("Dataset not found. Generating 'dataset.csv'...")
    import create_dataset
    create_dataset.generate_dataset()

# Load dataset
df = pd.read_csv("dataset.csv")
print(f"Loaded {df.shape[0]} text reviews.")

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    df['text'],
    df['sentiment'],
    test_size=0.2,
    random_state=42,
    stratify=df['sentiment']
)

print(f"Training on {len(X_train)} samples, testing on {len(X_test)} samples.")

# Model pipeline
model_pipeline = Pipeline([
    ('tfidf', TfidfVectorizer(
        ngram_range=(1, 2),
        max_features=5000,
        sublinear_tf=True
    )),
    ('classifier', LogisticRegression(
        C=1.0,
        max_iter=1000,
        solver='lbfgs'
    ))
])

# Train model
print("Training the Sentiment NLP Model...")
model_pipeline.fit(X_train, y_train)

# Evaluate
y_pred = model_pipeline.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print("\nModel training complete!")
print(f"Test Accuracy: {accuracy * 100:.2f}%")
print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# Save model
model_file = "sentiment_model.joblib"
joblib.dump(model_pipeline, model_file)
print(f"Model saved successfully to '{model_file}'.")