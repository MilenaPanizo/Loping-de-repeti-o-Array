let personagem = {};


while (true) {
    personagem.nome = prompt("Digite o nome do personagem: ");
    if (personagem.nome.trim() == "") {
        alert("Nome inválido!");
    } else {
        break;
    }
}

while (true) {
    personagem.obra = prompt("Digite a obra que o personagem faz parte: ");
    if (personagem.obra.trim() == "") {
       alert("Obra inválida!");
     } else {
        break;
    }
 }

 while (true) {
    personagem.tipo = prompt("Digite o tipo do personagem: "); 
     if (personagem.tipo.trim() == "") {
         alert("Tipo inválido!");
    } else {
        break;
    }
}



alert("personagem\n" + "Nome: " + personagem.nome + "\nObra: " + personagem.obra + "\nTipo: " + personagem.tipo);