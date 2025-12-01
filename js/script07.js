var soma = 0;

for (var i = 1; i <= 5; i++) {
    var numero = parseInt(prompt("Digite o " + i + "º número inteiro:"));
    soma += numero;
}

var media = soma / 5;

alert("A média aritmética dos números digitados é: " + media);
