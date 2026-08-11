import pandas as pd

INPUT_FILE = "data/Training_Essay_Data.csv"
OUTPUT_FILE = "data/cleaned_dataset.csv"

df = pd.read_csv(INPUT_FILE)

print("Original dataset:", df.shape)

# Keep only required columns
df = df[["text", "generated"]]

# Remove missing values
df = df.dropna(subset=["text", "generated"])

# Make sure text is string
df["text"] = df["text"].astype(str)

# Remove very short texts
df = df[df["text"].str.split().str.len() >= 50]

# Remove exact duplicate essays
df = df.drop_duplicates(subset=["text"])

# Keep valid labels only
df = df[df["generated"].isin([0, 1])]

# Shuffle dataset
df = df.sample(frac=1, random_state=42).reset_index(drop=True)

# Save
df.to_csv(OUTPUT_FILE, index=False)

print("\nCleaned dataset:", df.shape)

print("\nLabel distribution:")
print(df["generated"].value_counts())

print("\nLabel percentages:")
print(df["generated"].value_counts(normalize=True) * 100)

print("\nSaved to:", OUTPUT_FILE)