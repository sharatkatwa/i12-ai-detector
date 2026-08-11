from detector import predict_ai
from paragraph_analyzer import analyze_paragraphs
from report import build_report


def predict(essay: str):

    # Main AI detection
    result = predict_ai(essay)

    # Paragraph-level analysis
    paragraph_analysis = analyze_paragraphs(essay)

    # Metrics were already calculated inside predict_ai()
    metrics = result["metrics"]

    # Remove metrics from prediction because report
    # receives metrics separately
    prediction = {
        "classification": result["classification"],
        "ai_probability": result["ai_probability"],
        "confidence": result["confidence"],
        "processing_time": result["processing_time"]
    }

    report = build_report(
        prediction,
        metrics,
        paragraph_analysis
    )

    return report