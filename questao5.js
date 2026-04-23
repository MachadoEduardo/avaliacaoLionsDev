let stringPrincipal = 'string de teste';

function inverterString(string){
    let stringInvertida = ''; indexTemporario = string.length - 1;

    for(i = 0; i < string.length; i++){
        stringInvertida = stringInvertida + string[indexTemporario]
        indexTemporario--;
    }

    return console.log(`A nova string invertida é "${stringInvertida}"!`)
}

inverterString(stringPrincipal);