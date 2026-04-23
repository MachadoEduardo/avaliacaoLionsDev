let vetorNumeros = [5, 6, 138, 1, 15, 5, 23, 15, 26, 138, 342];

function identificarNumerosRepetidos(vetor){
    let vetorNumerosRepetidos = [];
    for(i = 0; i < vetor.length; i++){
       for(j = i + 1; j < vetor.length; j++){
            if(vetor[i] == vetor[j])
                vetorNumerosRepetidos.push(vetor[i]);
       }
    }

    return console.log(`Os números repetidos nesse vetor são: ${vetorNumerosRepetidos}!`)
}

identificarNumerosRepetidos(vetorNumeros);