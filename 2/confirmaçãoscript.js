let soma_total = 0;
let continuar;
let numero;

do{
numero = Number(prompt("Digite um numero inteiro"));

soma_total += numero;
continuar = prompt("Deseja inserir outro numero? (s/n)")

} while (continuar.toLocaleLowerCase() == "s");

console.log ("A soma total é: " + soma_total);
alert("A soma total é: " + soma_total);