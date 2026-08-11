from reasoner import generate_reasons

def build_report(prediction, metrics, paragraph_analysis):
    reasons = generate_reasons(metrics)

    return {
        "summary":{
        "classification": prediction["classification"],
        "ai_probability": prediction["ai_probability"],
        "confidence": prediction["confidence"],
        "processing_time": prediction["processing_time"],
        "model": "Random Forest - Linguistic Feature Detector"
        },
        **metrics,
        "reasons": reasons,
        "paragraph_analysis": paragraph_analysis
    }




    # AI-generated text often has unnaturally long sentences with very low variation.
# Real human writing has more variation in sentence structure and length.