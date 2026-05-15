// ler a idade de 15 pessoas; mostrar:
// a. quantidade de crianças (0 a 12 anos)
// b. quantidade de jovens de (13 a 19 anos)
// c. quantidade de adultos (20 a 60 anos)
// d. quantidade de idosos (maiores que 60 anos)
// e. ler o sexo de 10 pessoas. Garantir que o sexo será (F/M). Mostrar a quantidade
// de mulheres e a quantidade de homens.

let criança = 0;
let jovens = 0;
let adultos = 0;
let idosos = 0;
let mulheres = 0;
let homens = 0;

for (let i = 1; i <= 15; i++){
    let idade = parseInt(prompt("Digite a idade"))
    if (idade <= 12){
       criança++
    }
    else if (idade >= 13 && idade <= 19){
        jovens++
    }
    else if (idade >= 20 && idade <=60){
        adultos++
    }
    else if (idade > 60){
        idosos++
    }  
}

alert(`Contém: \n Crianças:${criança} \n Jovens: ${jovens} \n Adultos:${adultos} \n Idosos: ${idosos}`);

for (let i = 1; i <=10; i++){
    let sexo = parseInt(prompt("Digite '1' para sexo feminino e '2' para sexo masculino"));

    if (sexo = 1){
        homens++;
    }

    else if (sexo = 2){
        mulheres++;
    }
}
alert(`Contém: \n Mulheres: ${mulheres} \n Homens: ${homens}`);