let soma = 0;

for (let i = 0; i <= 5; i++) {

    let nome = prompt("Digite o nome do porduto: ");
    let preco = Number(prompt("Digite o preço:  "));

        soma += preco;
}
alert("O valor total dos produtos é R$ " + soma);