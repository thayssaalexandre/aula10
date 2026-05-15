let idade;
let peso;
let contarPessoas = 0;
let somaIdade = 0;

for (let i = 1; i <= 7; i++){
     idade = parseInt(prompt("Informe sua idade:"))
     peso = parseFloat(prompt("Informe seu peso:"))
     
     if (peso > 90){
        contarPessoas += 1
     }

     somaIdade += idade
}
alert(`Pessoas com mais o peso +90:  ${contarPessoas}`);
alert(`Média: ${(somaIdade/7).toFixed(2)}`);