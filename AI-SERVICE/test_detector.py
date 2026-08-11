from transformers import pipeline
from chunk_predictor import predict_chunks


classifier = pipeline(
    "text-classification",
    model="followsci/bert-ai-text-detector"
)

model = classifier.model
tokenizer = classifier.tokenizer


with open("samples/ai.txt", "r", encoding="utf-8") as file:
    text = file.read()


print("NORMAL:")
print(classifier(text))

print("\nEXPLICIT 512:")
print(
    classifier(
        text,
        truncation=True,
        max_length=512
    )
)