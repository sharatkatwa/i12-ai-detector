import time
import joblib
import pandas as pd

from metrics import calculate_metrics


MODEL_PATH = "finetune/ai_detector.pkl"

print("Loading AI detection model...")

model = joblib.load(MODEL_PATH)

print("AI detection model loaded!")


def predict_ai(text: str):
    start_time = time.perf_counter()

    metrics = calculate_metrics(text)

    basic = metrics["basic_statistics"]
    style = metrics["writing_style"]
    language = metrics["language_analysis"]

    features = pd.DataFrame([{
        "word_count": basic["word_count"],
        "sentence_count": basic["sentence_count"],
        "character_count": basic["character_count"],
        "reading_time_minutes": basic["reading_time_minutes"],
        "average_word_length": basic["average_word_length"],

        "vocabulary_diversity": style["vocabulary_diversity"],
        "average_sentence_length": style["average_sentence_length"],
        "sentence_length_variation": style["sentence_length_variation"],
        "lexical_density": style["lexical_density"],
        "unique_words": style["unique_words"],
        "content_words": style["content_words"],

        "noun_count": language["noun_count"],
        "verb_count": language["verb_count"],
        "adjective_count": language["adjective_count"],
        "adverb_count": language["adverb_count"],
        "pronoun_count": language["pronoun_count"]
    }])

    # Probability for class 0 and class 1
    probabilities = model.predict_proba(features)[0]

    human_probability = probabilities[0]
    ai_probability = probabilities[1]

    if ai_probability >= 0.70:
        classification = "Likely AI Generated"
        confidence = "High"

    elif ai_probability >= 0.50:
        classification = "Potentially AI-Assisted / Mixed"
        confidence = "Medium"

    elif ai_probability >= 0.30:
        classification = "Likely Human Written"
        confidence = "Medium"

    else:
        classification = "Likely Human Written"
        confidence = "High"

    processing_time = round(
        (time.perf_counter() - start_time) * 1000,
        2
    )

    return {
        "classification": classification,
        "ai_probability": float(round(ai_probability * 100, 2)),
        "human_probability": float(round(human_probability * 100, 2)),
        "confidence": confidence,
        "processing_time": processing_time,
        "metrics": metrics,
}



# from paragraph_analyzer import analyze_paragraphs
# import time
# from metrics import calculate_metrics
# from report import build_report
# from utils.classifier_model import classify_text


    

# def predict(essay: str):
#     start = time.time()
#     result = classify_text(essay)
#     paragraph_analysis = analyze_paragraphs(essay)
#     end = time.time()
#     metrics = calculate_metrics(essay)
    
#     # add the result from classify_text to the prediction
#     prediction = {
#         **result,
#         "processing_time": round((end - start) * 1000, 2)

#     }
#     report = build_report(prediction, metrics, paragraph_analysis)
#     return report