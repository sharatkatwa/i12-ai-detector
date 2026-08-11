import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report
)


TRAIN_FILE = "data/features_train.csv"
TEST_FILE = "data/features_test.csv"
MODEL_FILE = "finetune/ai_detector.pkl"


train_df = pd.read_csv(TRAIN_FILE)
test_df = pd.read_csv(TEST_FILE)

X_train = train_df.drop(columns=["generated"])
y_train = train_df["generated"]

X_test = test_df.drop(columns=["generated"])
y_test = test_df["generated"]


print("Training samples:", len(X_train))
print("Testing samples:", len(X_test))


model = RandomForestClassifier(
    n_estimators=200,
    max_depth=12,
    random_state=42,
    n_jobs=-1,
    class_weight="balanced"
)


print("\nTraining Random Forest...")

model.fit(X_train, y_train)

print("Training complete!")


predictions = model.predict(X_test)


accuracy = accuracy_score(y_test, predictions)
precision = precision_score(y_test, predictions)
recall = recall_score(y_test, predictions)
f1 = f1_score(y_test, predictions)


print("\n===== FINAL RESULTS =====")

print(f"Accuracy : {accuracy:.4f}")
print(f"Precision: {precision:.4f}")
print(f"Recall   : {recall:.4f}")
print(f"F1 Score : {f1:.4f}")


print("\nClassification Report:")

print(
    classification_report(
        y_test,
        predictions,
        target_names=["Human", "AI"]
    )
)


# Save model
joblib.dump(model, MODEL_FILE)

print("\nModel saved to:")
print(MODEL_FILE)


# Feature importance
importance = pd.DataFrame({
    "feature": X_train.columns,
    "importance": model.feature_importances_
})

importance = importance.sort_values(
    "importance",
    ascending=False
)

print("\nFeature importance:")
print(importance.to_string(index=False))