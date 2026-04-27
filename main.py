from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/") 
def home():
    return FileResponse('static/index.html')

@app.get("/calcola")
def imc_input(num1: float, num2: float):
    imc = num1/(num2*num2)
    if imc<=18.5:
        rispposta={"messaggio2":-1}
    elif imc>=24.9:
        risposta={"messaggio2":1}
    else:
        risposta={"messaggio2":0}

    return {"messaggio": imc}

