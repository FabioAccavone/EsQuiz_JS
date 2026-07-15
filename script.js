const domande = [

{
    domanda: "Qual è il linguaggio usato per il web lato client?",
    risposte:["Python","JavaScript","Java","C++"],
    corretta:"JavaScript"
},

{
    domanda:"Quanto fa 2 + 2?",
    risposte:["3","4","5","6"],
    corretta:"4"
},

{
    domanda:"Quale tag HTML crea un'immagine?",
    risposte:["div","img","p","h1"],
    corretta:"img"
}

];

let indice = 0;
let risposteUtente = [];

let quiz = document.getElementById("quiz");
let avanti = document.getElementById("avanti");
let controlla = document.getElementById("controlla");
let risultato = document.getElementById("risultato");

mostraDomanda();

function mostraDomanda(){

    quiz.innerHTML="";

    let h2=document.createElement("h2");
    h2.textContent=domande[indice].domanda;

    quiz.appendChild(h2);

    for(let risposta of domande[indice].risposte){

        let label=document.createElement("label");

        let radio=document.createElement("input");

        radio.type="radio";
        radio.name="domanda";
        radio.value=risposta;

        label.appendChild(radio);
        label.append(" "+risposta);

        quiz.appendChild(label);

    }

}

avanti.addEventListener("click",function(){

    let selezionata=document.querySelector('input[name="domanda"]:checked');

    if(selezionata==null){
        alert("Seleziona una risposta");
        return;
    }

    risposteUtente.push(selezionata.value);

    indice++;

    if(indice<domande.length){

        mostraDomanda();

    }
    else{

        quiz.innerHTML="<h2>Hai completato il quiz!</h2>";

        avanti.style.display="none";
        controlla.style.display="inline";

    }

});

controlla.addEventListener("click",function(){

    let punti=0;

    quiz.innerHTML="";

    for(let i=0;i<domande.length;i++){

        let div=document.createElement("div");

        let domanda=document.createElement("h3");
        domanda.textContent=domande[i].domanda;

        div.appendChild(domanda);

        let risposta=document.createElement("p");

        if(risposteUtente[i]==domande[i].corretta){

            risposta.textContent="✔ "+risposteUtente[i];
            risposta.className="corretta";
            punti++;

        }else{

            risposta.innerHTML=
            "✘ "+risposteUtente[i]+"<br>Corretta: "+ domande[i].corretta;

            risposta.className="sbagliata";

        }

        div.appendChild(risposta);

        quiz.appendChild(div);

    }

    risultato.textContent="Punteggio: "+punti+" / "+domande.length;

    controlla.style.display="none";

});