let vetorNumeros = [5, 6, 138, 1, 15, 5, 23, 5, 26, 138, 342];

function identificarNumerosRepetidos(vetor){
    let vetorNumerosRepetidos = [];
    
    for(i = 0; i < vetor.length; i++){
        if(!vetorNumerosRepetidos.includes(vetor[i])){
            for(j = i + 1; j < vetor.length; j++){
                if(vetor[i] == vetor[j]){
                    vetorNumerosRepetidos.push(vetor[i]);
                    break;
                }
            }
        }
    }
    return console.log(`Os números repetidos nesse vetor são: ${vetorNumerosRepetidos}!`)
}

identificarNumerosRepetidos(vetorNumeros);