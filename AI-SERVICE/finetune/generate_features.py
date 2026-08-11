import pandas as pd
import sys
import os

# Import from AI-SERVICE/metrics.py
sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)

from metrics import calculate_metrics


# INPUT_FILE = "data/train.csv"
# OUTPUT_FILE = "data/features_train.csv"
INPUT_FILE = "data/test.csv"
OUTPUT_FILE = "data/features_test.csv"

df = pd.read_csv(INPUT_FILE)

print("Loaded:", len(df), "essays")

features = []

for i, row in df.iterrows():

    text = row["text"]
    label = row["generated"]

    metrics = calculate_metrics(text)

    basic = metrics["basic_statistics"]
    style = metrics["writing_style"]
    language = metrics["language_analysis"]

    features.append({
        # Basic statistics
        "word_count": basic["word_count"],
        "sentence_count": basic["sentence_count"],
        "character_count": basic["character_count"],
        "reading_time_minutes": basic["reading_time_minutes"],
        "average_word_length": basic["average_word_length"],

        # Writing style
        "vocabulary_diversity": style["vocabulary_diversity"],
        "average_sentence_length": style["average_sentence_length"],
        "sentence_length_variation": style["sentence_length_variation"],
        "lexical_density": style["lexical_density"],
        "unique_words": style["unique_words"],
        "content_words": style["content_words"],

        # Language analysis
        "noun_count": language["noun_count"],
        "verb_count": language["verb_count"],
        "adjective_count": language["adjective_count"],
        "adverb_count": language["adverb_count"],
        "pronoun_count": language["pronoun_count"],

        # Target
        "generated": label
    })

    if (i + 1) % 1000 == 0:
        print(f"Processed {i + 1}/{len(df)}")


features_df = pd.DataFrame(features)

features_df.to_csv(
    OUTPUT_FILE,
    index=False
)

print("\nFeature extraction complete!")
print("Shape:", features_df.shape)
print("Saved to:", OUTPUT_FILE)

print("\nColumns:")
print(features_df.columns.tolist())

print("\nPreview:")
print(features_df.head())