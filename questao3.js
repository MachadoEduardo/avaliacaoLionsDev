let vetorNumeros = [355, 16, 138, 1852, 411];

function verificarMaiorNumero(vetor){
    let maiorNumero = vetor[0];
    for(i = 1; i < vetor.length; i++){
        if(maiorNumero < vetor[i])
            maiorNumero = vetor[i]
    }

    return console.log(`O maior número nesse array é ${maiorNumero}!`)
}

verificarMaiorNumero(vetorNumeros);