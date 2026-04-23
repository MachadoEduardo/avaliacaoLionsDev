const vetorVogais = ['a', 'e', 'i', 'o', 'u'];
let stringPrincipal = 'string de teste';

function contarVogais(string){
    let contagem = 0;
    for(i = 0; i < string.length; i++){
        if(vetorVogais.includes(string[i]))
            contagem++;
    }

    return console.log(`O total de vogais nessa string é ${contagem}!`)
}

contarVogais(stringPrincipal);