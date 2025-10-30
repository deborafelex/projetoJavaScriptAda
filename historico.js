const prompt = require("prompt-sync")();
const { historicoCompras } = require("./compras");

function listarHistorico() {
  console.log("\nHistórico geral de compras:");

  if (historicoCompras.length === 0) {
    console.log("Nenhuma compra realizada ainda.");
    return;
  }

  historicoCompras.forEach((registro, i) => {
    console.log(`\nCompra ${i + 1} - ${registro.data}`);
    console.log(`Cliente: ${registro.cliente} - CPF: ${registro.cpf}`);    
    registro.itens.forEach(item => {
      console.log(`Produto: ${item.nome}, quantidade: ${item.quantidade}`);
    });
    console.log(`Total pago: R$ ${registro.total.toFixed(2)}`);
  });
}
module.exports = { listarHistorico };