let stringPrincipal = "string de teste"

function identificarLetrasRepetidas(string){
    let contagem = 0;

    for(i = 0; i < string.length; i++){
       for(j = i; j < string.length; j++){
            if(string[i] == string[j])
                contagem++;
       }
       console.log(`Letra: ${string[i]} - Quantidade ${contagem}`);
       contagem = 0;
    }
}

identificarLetrasRepetidas(stringPrincipal);