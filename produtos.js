const produtos = [];

function cadastrarProduto(item, preco) {
  produtos.push({ item, preco });
  console.log(`Produto "${item}" cadastrado com sucesso!`);
}

function listarProdutos() {
  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
    return;
  }
  console.log("Lista de produtos:");
  produtos.forEach((p, i) => {
    console.log(`${i + 1}. ${p.item} - R$${p.preco.toFixed(2)}`);
  });
}

module.exports = { cadastrarProduto, listarProdutos, produtos };