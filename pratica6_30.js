//Faça um programa que receba várias idades e que calcule e mostre a média das idades digitadas. Finalize digitando idade igual a 0.

let soma = 0;
let contador = 0;
let idade = 2;

while (idade>0){
    idade = parseInt(prompt("Informe a idade e digite '0' para finalizar"))
    soma+= idade;
    contador ++;
}

// não finalizado