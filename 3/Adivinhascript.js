let numerosecreto = 7;
let Escolha;
let tentativas = 0;
do{

    Escolha = Number(prompt("Escolha um numero entre(1-10:"));
    tentativas++;
    if (Escolha !== numerosecreto){
alert("Errado! Tente Novamente ");
    }

} while (Escolha !== numerosecreto);
alert (`Parábens! Você Acertou o Numero com um total de ${tentativas} tentativas.`);






