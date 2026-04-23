let stringPrincipal = 'banana ananab';

function inverterString(string){
    let stringInvertida = ''; indexTemporario = string.length - 1;

    for(i = 0; i < string.length; i++){
        stringInvertida = stringInvertida + string[indexTemporario]
        indexTemporario--;
    }

    return verificarPalindromo(stringInvertida);
}

function verificarPalindromo(stringInvertida){
    if(stringInvertida === stringPrincipal)
        return console.log(`A string é um palíndromo!`)
    else
        return console.log(`A string não é um palíndromo!`)
}

inverterString(stringPrincipal);
