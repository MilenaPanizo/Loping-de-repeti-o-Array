let nome;
let obra = [];
let tipo = [];

while (true) {    
    nome = prompt("Digite o nome do personagem: "); 
    if (nome.trim() == "") {    
      alert("Nome inválido!");
} else {
    break;
    }
} 

while (true) {
    obra = prompt("Digite a obra que o personagem faz parte: ");
    if (obra.trim() == "") {
        alert("Obra inválida!");
    } else {
        break;
    }
}

while (true) {
    tipo = prompt("Digite o tipo do personagem: "); 
    if (tipo.trim() == "") {
        alert("Tipo inválido!");
    } else {
        break;
    }
}

alert("personagem\n" + "Nome: " + nome + "\nObra: " + obra + "\nTipo: " + tipo);