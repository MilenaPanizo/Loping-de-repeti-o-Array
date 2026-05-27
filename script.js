let produtos = [];
let soma = 0;
let preco;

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
    produtos[i] = {
        nomeProduto: nome,
        precoProduto: preco,
        
    }
}

let mensagem = "== PRODUTOS ==\n\n";

let precoMaior = produto[0].preco;
let precoMenor = produto[0].preco;

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos [i].nomeProduto + "\n";
    mensagem += "Preço: R$ " + produtos [i].precoProduto + "\n\n";
    mensagem += "Preço: R$ " + produtos [i].somaProduto + "\n\n";
    mensagem += "-------------------\n\n";

    if(produtos[i].preco > precoMaior){
    precoMaior = produtos[i].preco

    } else if (produtos[i].preco < precoMenor) {

      precoMenor = produtos[i].preco
    }
}

mensagem += "Valor total" + soma + "/n"
mensagem += "Valor Maior" + precoMaior + "/n"
mensagem += "Valor Menor" + precoMenor + "/n"
alert(mensagem);
