let nomeDaLoja = "cupshop";
let pecaDeRoupa = "cinto do xbox";

let precoPeca = 199;
let quantidadeEstoque = 25;

let temPromocao = true;
let lojaAberta = false;

console.log(`Loja: ${nomeDaLoja} | Produto: ${pecaDeRoupa} | Preco: R$ ${precoPeca.toFixed(2)} | Estoque: ${quantidadeEstoque} | Promocao: ${temPromocao}`);

if (lojaAberta) {
    console.log(`A ${nomeDaLoja} esta aberta, pode entrar`);
} else {
    console.log(`A ${nomeDaLoja} esta fechada no momento`);
}

if (temPromocao) {
    console.log(`Aproveite, o ${pecaDeRoupa} esta em promocao`);
} else {
    console.log(`O ${pecaDeRoupa} esta com o preco normal de R$ ${precoPeca.toFixed(2)}`);
}

let catalogoProdutos = ["cinto do xbox", "camiseta playstation", "moletom nintendo", "bone gamer", "meia do mario", "jaqueta cyberpunk"];
console.log(catalogoProdutos);
