const prompt = require("prompt-sync")( );
const { cadastrarProduto, listarProdutos } = require("./produtos");
const { cadastrarCliente } = require("./clientes");
const { realizarCompra, historicoCompras } = require("./compras");
const { listarHistorico } = require("./historico");

while (true) {
  console.log("Loja Virtual");
  console.log("Escolha uma opção:");
  console.log("1 - Cadastrar produto");
  console.log("2 - Listar produtos");
  console.log("3 - Cadastrar cliente");
  console.log("4 - Realizar uma compra");
  console.log("5 - Histórico de compras")
  console.log("0 - Sair");

  const opcao = prompt("Opção: ");

  if (opcao === "1") {
    const item = prompt("Nome do produto: ");
    const preco = parseFloat(prompt("Preço do produto: "));
    cadastrarProduto(item, preco);
  } else if (opcao === "2") {
    listarProdutos();
  } else if (opcao === "3") {
    const nome = prompt("Nome do cliente: ");
    const cpf = prompt("CPF: ");
    cadastrarCliente(nome, cpf);
  } else if (opcao === "4") {
    realizarCompra();
  } else if (opcao === "5") {
    listarHistorico();
  } else if (opcao === "0") {
    console.log("Saindo...");
    break;
  } else {
    console.log("Opção inválida.");
  }
}



