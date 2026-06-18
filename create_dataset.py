import csv
import random

# Labeled templates for synthetic dataset generation
subjects = [
    "The product", "The app", "This service", "The software", "Customer support",
    "The delivery", "The item", "This purchase", "The support team", "The interface",
    "The battery life", "The design", "The performance", "The quality", "This tool"
]

pos_phrases = [
    "is absolutely amazing", "works perfectly", "is incredibly fast", "helped me so much",
    "is highly recommended", "is a great success", "is very beautiful", "is excellent",
    "is worth every penny", "exceeded my expectations", "is a lifesaver", "is top-notch",
    "is extremely reliable", "is brilliant and user-friendly", "is the best ever"
]

neg_phrases = [
    "is terrible", "crashed constantly", "is extremely slow", "is a complete waste of money",
    "totally disappointed me", "is very poor quality", "is broken", "is useless",
    "fails completely", "is the worst purchase", "is incredibly buggy", "has major issues",
    "is absolute garbage", "frustrated me to no end", "is extremely annoying"
]

neu_phrases = [
    "is average", "gets the job done", "is okay", "arrived on time", "is standard",
    "performs as expected", "is moderate", "is plain", "is ordinary", "is decent",
    "does what it says", "is acceptable", "is nothing special", "is functional", "is just fine"
]

extra_pos = [
    "Love it!", "So happy with this.", "Great job guys.", "Five stars!", "Fantastic quality.",
    "Very satisfied.", "Best app in the market.", "Sleek and fast.", "Wonderful experience.",
    "Absolutely thrilled!"
]

extra_neg = [
    "Hate it.", "Waste of time.", "Don't buy this.", "Terrible customer support.", "Very buggy.",
    "Completely useless.", "Extremely slow.", "Dreadful experience.", "Avoid at all costs.",
    "Very disappointed."
]

extra_neu = [
    "It's alright.", "Okay I guess.", "Arrived yesterday.", "Using it now.", "Average product.",
    "It works.", "Standard features.", "Normal performance.", "Nothing new.", "Acceptable quality."
]

def generate_dataset(filename="dataset.csv"):
    dataset = []
    
    # 1. Generate base template-driven samples (15 * 15 * 5 = 1125 combinations per sentiment)
    # Positive combinations
    for sub in subjects:
        for pos in pos_phrases:
            dataset.append((f"{sub} {pos}.", "positive"))
            dataset.append((f"{sub} {pos}! {random.choice(extra_pos)}", "positive"))
            
    # Negative combinations
    for sub in subjects:
        for neg in neg_phrases:
            dataset.append((f"{sub} {neg}.", "negative"))
            dataset.append((f"{sub} {neg}. {random.choice(extra_neg)}", "negative"))
            
    # Neutral combinations
    for sub in subjects:
        for neu in neu_phrases:
            dataset.append((f"{sub} {neu}.", "neutral"))
            dataset.append((f"{sub} {neu}. {random.choice(extra_neu)}", "neutral"))

    # 2. Add extra individual short sentences to diversify
    for phrase in extra_pos:
        dataset.append((phrase, "positive"))
        dataset.append((f"{phrase} {random.choice(pos_phrases)}", "positive"))
    for phrase in extra_neg:
        dataset.append((phrase, "negative"))
        dataset.append((f"{phrase} {random.choice(neg_phrases)}", "negative"))
    for phrase in extra_neu:
        dataset.append((phrase, "neutral"))
        dataset.append((f"{phrase} {random.choice(neu_phrases)}", "neutral"))

    # Shuffle dataset
    random.seed(42)
    random.shuffle(dataset)

    # Save to CSV
    with open(filename, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(["text", "sentiment"])
        for row in dataset:
            writer.writerow(row)
            
    print(f"Generated balanced dataset with {len(dataset)} samples saved to '{filename}'.")

if __name__ == "__main__":
    generate_dataset()

