let vetorNumeros = [5, 6, 138, 1, 4];

function verificarPares(vetor){
    let contagem = 0;
    for(i = 0; i < vetor.length; i++){
        if(vetor[i] % 2 == 0)
            contagem++;
    }

    return console.log(`A quantidade de números pares nesse array é ${contagem}!`)
}

verificarPares(vetorNumeros);