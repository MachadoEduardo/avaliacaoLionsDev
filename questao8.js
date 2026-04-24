let stringPrincipal = "string teste"

function identificarLetrasRepetidas(string){
    let vetorString = string.split('', string.length), contagem = 0, letrasRepetidas = [];

    for(i = 0; i < vetorString.length; i++){
        if(!letrasRepetidas.includes(vetorString[i])){
            for(j = i; j < 12; j++){
                if(vetorString[i] == vetorString[j]){
                    letrasRepetidas.push(vetorString[i]);
                    contagem++;
                }
           }
           console.log(`Letra: ${vetorString[i]} - Quantidade ${contagem}`);
        }
       contagem = 0;
    }
}

identificarLetrasRepetidas(stringPrincipal);

