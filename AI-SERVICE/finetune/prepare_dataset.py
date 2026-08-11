import pandas as pd
from sklearn.model_selection import train_test_split

INPUT_FILE = "data/cleaned_dataset.csv"

df = pd.read_csv(INPUT_FILE)

# Make sure text is a string
df["text"] = df["text"].astype(str)

# Stratified split: preserves human/AI ratio
train_df, temp_df = train_test_split(
    df,
    test_size=0.20,
    stratify=df["generated"],
    random_state=42
)

val_df, test_df = train_test_split(
    temp_df,
    test_size=0.50,
    stratify=temp_df["generated"],
    random_state=42
)

train_df.to_csv("data/train.csv", index=False)
val_df.to_csv("data/validation.csv", index=False)
test_df.to_csv("data/test.csv", index=False)

print("Train:", train_df.shape)
print("Validation:", val_df.shape)
print("Test:", test_df.shape)

print("\nTrain labels:")
print(train_df["generated"].value_counts())

print("\nValidation labels:")
print(val_df["generated"].value_counts())

print("\nTest labels:")
print(test_df["generated"].value_counts())