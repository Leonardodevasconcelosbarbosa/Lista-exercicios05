const numero = parseInt(prompt("Digite um número inteiro:"));
var soma = 0;

for (var i = 3; i <= numero; i += 3) {
    soma += i;
}

alert("A soma de todos os múltiplos de 3 até " + numero + " é: " + soma);
