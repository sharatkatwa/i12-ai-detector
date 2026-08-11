


def generate_reasons(metrics):

    reasons = []

    # Extract nested writing_style dictionary
    style = metrics.get("writing_style", {})

    if style.get("vocabulary_diversity", 0) < 0.45:
        reasons.append("Low vocabulary diversity detected.")
    else:
        reasons.append(
            "Vocabulary diversity is within the expected range."
        )

    if style.get("sentence_length_variation", 0) < 4:
        reasons.append(
            "Sentence lengths are highly consistent."
        )
    else:
        reasons.append(
            "Sentence lengths vary naturally."
        )

    if style.get("average_sentence_length", 0) > 25:
        reasons.append(
            "Sentences are unusually long."
        )

    return reasons