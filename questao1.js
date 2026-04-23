let vetorNumeros = [5, 6, 9, 1, 4];

function somarNumeros(vetor){
    let resultado = 0;
    for(i = 0; i < vetor.length; i++){
        resultado = vetor[i] + resultado
    }
    return calcularMedia(resultado, vetor);
}

function calcularMedia(soma, vetor){
    let resultado = 0;

    resultado = soma / vetor.length;

    console.log(`A média dos valores desse vetor é ${resultado}!`)
}

somarNumeros(vetorNumeros);