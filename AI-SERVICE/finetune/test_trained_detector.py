import sys
import os

# Allow importing detector.py from AI-SERVICE
sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)

from detector import predict_ai


samples = [
    "samples/human.txt",
    "samples/ai.txt",
    "samples/mixed.txt"
]


for file_path in samples:

    print("\n" + "=" * 60)
    print(file_path)
    print("=" * 60)

    with open(file_path, "r", encoding="utf-8") as file:
        text = file.read()

    result = predict_ai(text)

    print("\nClassification:", result["classification"])
    print("AI score:", result["ai_score"])
    print("Human score:", result["human_score"])
    print("Confidence:", result["confidence"])