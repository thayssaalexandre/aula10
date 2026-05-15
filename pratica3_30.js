// ler dez números e mostrar o produto dos ímpares e a soma dos pares.

let acumulador = 1;
let num;
let numPar = 0;

for (let i = 1; i <= 10; i++){
    
    num = parseInt(prompt("Digite um número:"))
 
    if (num %2 == 0){
        numPar+= num;
    }
    else {
        acumulador *= num  
              
    }
}
alert(`Soma dos pares: ${numPar}`);
alert(`Produto dos ímpares: ${acumulador}`);