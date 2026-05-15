//Faça um programa que receba várias idades e que calcule e mostre a média das idades digitadas. Finalize digitando idade igual a 0.

let soma = 0;
let contador = 0;
let idade = 2;

while (idade != 0){
    idade = parseInt(prompt("Informe a idade e digite '0' para finalizar"));
    if (idade == 0){
        let media = soma/contador;
        alert(`A média das idade é ${media}`)
    }
    else{
        soma+= idade;
        contador++;
        console.log(contador);        
    }
}

