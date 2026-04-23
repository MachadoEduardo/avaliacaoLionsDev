let vetorNumeros = [355, 16, 138, 152, 411];

function verificarMaiorNumero(vetor){
    let maiorNumero = vetor[0];
    for(i = 1; i < vetor.length; i++){
        if(maiorNumero < vetor[i])
            maiorNumero = vetor[i]
    }

    return maiorNumero;
}

function verificarMenorNumero(vetor){
    let menorNumero = vetor[0];
    for(i = 1; i < vetor.length; i++){
        if(menorNumero > vetor[i])
            menorNumero = vetor[i]
    }

    return menorNumero;
}

function calcularDiferenca(maiorNumero, menorNumero){
    resultadoDiferenca = maiorNumero - menorNumero;

    return console.log(`O cálculo da diferença entre o maior e menor número desse vetor é ${resultadoDiferenca}!`);
}


calcularDiferenca(verificarMaiorNumero(vetorNumeros), verificarMenorNumero(vetorNumeros));