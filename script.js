let produtos = [];
let soma = 0;
let preco

for (let i = 0; i < 5; i++) {
    let nome;

    while(true) {
        nome = prompt("Digite o nome do produto: ");

        if (nome.trim() == "") {
            alert("O nome é inválido");
        }else {
            break;
        }
   }

    while (true) {
        preco = Number(prompt("Digite o preço do produto "));

        if (isNaN(preco)) {
            alert("Você não digitou um número!");
        }else {
            break;
        }
        
    }
soma = soma + preco
    produtos[i] = {
        nomeProduto: nome,
        precoProduto: preco,
        somaProduto: soma,
    }
}

let mensagem = "== PRODUTOS ==\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos [i].nomeProduto + "\n";
    mensagem += "Preço: R$ " + produtos [i].precoProduto + "\n\n";
    mensagem += "Preço: R$ " + produtos [i].somaProduto + "\n\n";
    mensagem += "-------------------\n\n";
    
}

alert(mensagem);
