from fastapi import FastAPI
from pydantic import BaseModel
from detector import predict
app = FastAPI()

@app.get('/')
def home():
    return {"Message":'AI service is running'}


class EssayRequest(BaseModel):
    essay: str
@app.post("/predict")
def predict_text(request: EssayRequest):
   
    prediction = predict(request.essay)
    
    
    return prediction