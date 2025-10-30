const prompt = require("prompt-sync")();
const { produtos, listarProdutos } = require("./produtos");
const { clientes } = require("./clientes");

let historicoCompras = [];

function realizarCompra() {
  const cpf = prompt("CPF do cliente: ");
  const cliente = clientes.find(c => c.cpf === cpf);
  if (!cliente) {
    console.log("Cliente não encontrado.\n");
    return;
  }

    let total = 0;
    const compra = [];
    
    while (true) {
    listarProdutos();
    const nomeProduto = prompt("Digite o nome do produto (ou 'fim' para encerrar): ");
    if (nomeProduto.toLocaleLowerCase() === "fim") break;

    const produto = produtos.find(p => p.item === nomeProduto);
    if (!produto) {
        console.log("Produto não encontrado. \n");
        continue;
    }

    const quantidade = parseInt(prompt("Quantidade: "));
    total += produto.preco * quantidade;
    compra.push({ nome: produto.item, quantidade });
}

const desconto = total >= 100 ? total * 0.1 : 0;
const totalFinal = total - desconto;

historicoCompras.push({
    cliente: cliente.nome,
    cpf: cliente.cpf,
    data: new Date().toLocaleString(),
    itens: compra,
    total: totalFinal,
});

console.log(`\n Compra realizada por ${cliente.nome}`);
console.log(`Total: R$ ${total.toFixed(2)}`);
console.log(`Desconto: R$ ${desconto.toFixed(2)}`);
console.log(`Total a pagar: R$ ${totalFinal.toFixed(2)}\n`);
}

module.exports = { realizarCompra, historicoCompras };
