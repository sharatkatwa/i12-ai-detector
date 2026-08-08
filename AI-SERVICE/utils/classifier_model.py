from transformers import pipeline


print("Loading AI detection model...")

classifier = pipeline(
    "text-classification",
    model="roberta-base-openai-detector"
)

print("Model loaded successfully!")

def classify_text(text:str):
    result = classifier(text)[0]
    label = result["label"]
    score = result["score"]
    return {
        "classification": (
            "Likely Human Written"
            if label == "Real"
            else "Likely AI Generated"
        ),
        "ai_probability": round(score * 100, 2),
        "confidence": (
            "High"
            if score > 0.90
            else "Medium"
            if score > 0.70
            else "Low"
        )
    }