let nomedoproduto;

do { 
    nomedoproduto = prompt("Digite o nome do produto");

if (nomedoproduto.length < 3) {
    alert("Nome Invalido. O Produto deve ter no minimo 3 caracteres ");

}

} while (nomedoproduto.length < 3);
alert("Produto Cadastrado com sucesso:" + nomedoproduto);




