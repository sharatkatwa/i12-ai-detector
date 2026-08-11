import pandas as pd

FILE_PATH = "data/Training_Essay_Data.csv"

df = pd.read_csv(FILE_PATH)

print("Dataset shape:", df.shape)

print("\nColumns:")
print(df.columns.tolist())

print("\nFirst 5 rows:")
print(df.head())

print("\nLabel distribution:")
print(df["generated"].value_counts())

print("\nLabel percentages:")
print(df["generated"].value_counts(normalize=True) * 100)

print("\nMissing values:")
print(df.isnull().sum())

print("\nDuplicate rows:", df.duplicated().sum())

# Word count
df["word_count"] = df["text"].fillna("").apply(
    lambda x: len(x.split())
)

print("\nWord count statistics:")
print(df["word_count"].describe())