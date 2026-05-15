let maior = 0;
let num;

for (i = 1; i <=5; i++){
    let num = parseInt(prompt("Digite um número:"));
    if (num > maior){
        maior = num
    }
}
alert(`O maior número: ${maior}`);