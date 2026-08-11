
def aggregate_predictions(predictions):

    if not predictions:
        return {
            "classification": "Unable to Analyze",
            "ai_score": 0,
            "confidence": "Low"
        }

    total_tokens = sum(
        prediction["token_count"]
        for prediction in predictions
    )

    ai_score = 0

    for prediction in predictions:

        label = prediction["label"]
        score = prediction["score"]
        tokens = prediction["token_count"]

        if label == "LABEL_1":
            chunk_ai_score = score
        else:
            chunk_ai_score = 1 - score

        weight = tokens / total_tokens

        ai_score += chunk_ai_score * weight

    ai_score *= 100

    if ai_score >= 80:
        classification = "Likely AI Generated"
        confidence = "High"

    elif ai_score >= 60:
        classification = "Likely AI Generated"
        confidence = "Medium"

    elif ai_score >= 40:
        classification = "Mixed / Uncertain"
        confidence = "Low"

    else:
        classification = "Likely Human Written"
        confidence = "High"

    return {
        "classification": classification,
        "ai_score": round(ai_score, 4),
        "confidence": confidence
    }