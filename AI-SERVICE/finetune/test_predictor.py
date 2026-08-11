import sys
import os

# Allow importing predictor.py from AI-SERVICE
sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)

from predictor import predict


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
        essay = file.read()

    result = predict(essay)

    print("\nSummary:")
    print(result["summary"])

    print("\nReasons:")
    for reason in result["reasons"]:
        print("-", reason)

    print("\nParagraph analysis:")
    print(result["paragraph_analysis"])