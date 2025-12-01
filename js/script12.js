const numero = parseInt(prompt("Digite um número inteiro:"));
var fatorial = 1;

for (var i = 1; i <= numero; i++) {
    fatorial *= i; // mesma coisa que fatorial = fatorial * i
}

alert("O fatorial de " + numero + " é: " + fatorial);
