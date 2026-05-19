let totalPedido = 0;
let opcao;

do{

    opcao = Number(prompt(
        "Menu Para Atendimento de Cafeteria" +
        "1 - Café Expresso (R$5,00)" +
        "2 - Capuccino (R$7,00)" +
        "3 - Pao de queijo (R$4,00)" +
        "0 - Finalizar Pedido" +
        "Escolha Uma Opção:"
    ));

switch(opcao){

    case 1:
        totalPedido += 5;
        alert("Café Expresso adicionado")
break;
    case 2:
        totalPedido += 7;
        alert("Capuccino adicionado")
        break;
        case 3:
            totalPedido += 4;
            alert ("Pao De Queijo adicionado")
            break;
            case 0:
            alert("Finalizando seu pedido...");
            break;
        default:
            alert("Opção inválida! Tente novamente.");
            break;
    }
} while (opcao !== 0); 

alert("Pedido finalizado. O total da sua conta é R$ " + totalPedido.toFixed(2));





















 while ("Escolha !== 0");