let numeros = [];

for (let i = 0; i < 5; i++) {

while (true) {
    numeros[i] = Number(prompt("Digite um número: "));

    if (isNaN(numeros[i])){
        alert("Você não digitou um número!");
    }else{
        break;
    }  
}
}

let mensagem = "NÚMEROS\n\n\n";

for (let i = 0; i < numeros.length; i++) {
    mensagem += "número: " + numeros[i] + "\n"; 
}
alert(mensagem);