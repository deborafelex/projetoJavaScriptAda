const clientes = [];

function cadastrarCliente( nome, cpf ) {
    clientes.push({ nome, cpf, historico: [] });
    console.log(`Cliente: ${nome}, CPF: ${cpf}`);
}

module.exports = { cadastrarCliente, clientes };