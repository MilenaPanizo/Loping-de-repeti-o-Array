let produtoMaisBarato
let produtoMaisCaro

for (let i = 0; i < 3; i++) {
    let nome;       
    while(true) {
        nome = prompt("Digite o nome do produto: ");
        if (nome) {
            break;
        }
    }
    let preco = Number(prompt("Digite o preço: "));
    if (i === 0) {
        produtoMaisBarato = { nome, preco };
        produtoMaisCaro = { nome, preco };
    } else {
        if (preco < produtoMaisBarato.preco) {
            produtoMaisBarato = { nome, preco };
        }
        if (preco > produtoMaisCaro.preco) {
            produtoMaisCaro = { nome, preco };
        }
    }
}
alert("O produto mais barato é " + produtoMaisBarato.nome + " com preço de R$ " + produtoMaisBarato.preco);
alert("O produto mais caro é " + produtoMaisCaro.nome + " com preço de R$ " + produtoMaisCaro.preco);