from utils.split_paragraph import split_paragraphs
from detector import predict_ai
from metrics import calculate_metrics


def analyze_paragraphs(text: str):

    paragraphs = split_paragraphs(text)

    results = []

    for index, paragraph in enumerate(paragraphs):

        word_count = len(paragraph.split())

        # Don't analyze very short paragraphs
        if word_count < 20:
            results.append({
                "paragraph": index + 1,
                "preview": paragraph,
                "status": "Too short to analyze"
            })

            continue

        # Run our trained Random Forest detector
        prediction = predict_ai(paragraph)

        # Get metrics
        all_metrics = calculate_metrics(paragraph)

        # Only select the metrics we want
        paragraph_metrics = {
            "word_count": all_metrics["basic_statistics"]["word_count"],
            "vocabulary_diversity": all_metrics["writing_style"]["vocabulary_diversity"],
            "sentence_length_variation": all_metrics["writing_style"]["sentence_length_variation"]
        }

        results.append({
            "paragraph": index + 1,
            "preview": (
                paragraph[:100] + "..."
                if len(paragraph) > 100
                else paragraph
            ),
            "status": "Analyzed",
            "prediction": {
                "classification": prediction["classification"],
                "ai_probability": prediction["ai_probability"],
                "confidence": prediction["confidence"]
            },
            "metrics": paragraph_metrics
        })

    total_paragraphs = len(paragraphs)

    analyzed_paragraphs = [
        result
        for result in results
        if result["status"] == "Analyzed"
    ]

    ai_paragraphs = [
        result
        for result in analyzed_paragraphs
        if result["prediction"]["classification"] == "Likely AI Generated"
    ]

    human_paragraphs = [
        result
        for result in analyzed_paragraphs
        if result["prediction"]["classification"] == "Likely Human Written"
    ]

    too_short_paragraphs = [
        result
        for result in results
        if result["status"] == "Too short to analyze"
    ]

    ai_percentage = (
        round(
            (len(ai_paragraphs) / len(analyzed_paragraphs)) * 100,
            2
        )
        if analyzed_paragraphs
        else 0
    )

    return {
        "summary": {
            "total_paragraphs": total_paragraphs,
            "analyzed_paragraphs": len(analyzed_paragraphs),
            "likely_ai": len(ai_paragraphs),
            "likely_human": len(human_paragraphs),
            "too_short": len(too_short_paragraphs),
            "ai_paragraph_percentage": ai_percentage
        },
        "details": results
    }