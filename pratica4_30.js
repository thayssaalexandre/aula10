//ler a idade de 8 pessoas e mostrar a menor idade

let menor = 23456;
let idade;

for (i = 1; i <=8; i++){
    let idade = parseInt(prompt("Digite sua idade:"));
    if (idade < menor){
        menor = idade
    }
}
alert(`A menor idade é: ${menor}`);