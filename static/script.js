async function calcolaImc() {
    const num1 = document.getElementById('peso').value;
    const num2 = document.getElementById('altezza').value;

    if (num1===""){
        alert("inserisci il peso");
        return;
    }

    if (num2===""){
        alert("inserisci l'altezza");
        return;
    }

    const res = await fetch(`/calcola?num1=${num1}&num2=${num2}`);
    const json = await res.json();

    if (json.messaggio == -1){
        document.getElementById("risultato").innerText = "sottopeso";
    }
    else if (json.messaggio == 1){
        document.getElementById("risultato").innerText = "sovrappeso";
    }
    else{
        document.getElementById("risultato").innerText = "normopeso";
    }

    document.getElementById('risposta').innerText = json.messaggio
    document.getElementById('risultato').innerText = json.messaggio2
}
document.getElementById('btn-calcola').addEventListener('click', calcolaImc)