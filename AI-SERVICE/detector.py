from paragraph_analyzer import analyze_paragraphs
import time
from metrics import calculate_metrics
from report import build_report
from utils.classifier_model import classify_text


    

def predict(essay: str):
    start = time.time()
    result = classify_text(essay)
    paragraph_analysis = analyze_paragraphs(essay)
    end = time.time()
    metrics = calculate_metrics(essay)
    
    # add the result from classify_text to the prediction
    prediction = {
        **result,
        "processing_time": round((end - start) * 1000, 2)

    }
    report = build_report(prediction, metrics, paragraph_analysis)
    return report