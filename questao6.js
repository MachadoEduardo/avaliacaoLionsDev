let vetorNumeros = [5, 6, 138, 1, 4];

function somarPares(vetor){
    let soma = 0;
    for(i = 0; i < vetor.length; i++){
        if(vetor[i] % 2 == 0)
            soma = soma + vetor[i];
    }

    return console.log(`A soma de números pares nesse array é ${soma}!`)
}

somarPares(vetorNumeros);