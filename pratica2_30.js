let num;
let contador = 1;

for (let i = 1; i <= 10; i++){
     num = parseInt(prompt("digite um número:"))

    contador *= num
}
alert(`Produto = ${contador}`)