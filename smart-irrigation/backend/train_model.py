import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
import joblib

# Load dataset
data = pd.read_csv("dataset/Crop_recommendation.csv")

# Features
X = data.drop("label", axis=1)

# Target
y = data["label"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Better model
model = DecisionTreeClassifier()

# Train
model.fit(X_train, y_train)

# Save
joblib.dump(model, "crop_model.pkl")

print("AI Model Trained Successfully")