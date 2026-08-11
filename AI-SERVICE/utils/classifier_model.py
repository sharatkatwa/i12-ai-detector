from transformers import pipeline


print("Loading AI detection model...")

classifier = pipeline(
    "text-classification",
    model="followsci/bert-ai-text-detector"
)

print("Model loaded successfully!")

def classify_text(text:str):
    result = classifier(text)[0]
    label = result["label"]
    score = result["score"]

    ai_probability = (
    score * 100
    if label == "LABEL_1"
    else (1 - score) * 100
)
    return {
        "classification": (
            "Likely Human Written"
            if label == "LABEL_0"
            else "Likely AI Generated"
        ),
        "ai_probability": round(ai_probability, 4),
        "confidence": (
            "High"
            if score > 0.90
            else "Medium"
            if score > 0.70
            else "Low"
        )
    }