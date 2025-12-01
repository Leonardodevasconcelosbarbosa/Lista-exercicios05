var maior = Number.NEGATIVE_INFINITY; // inicializa com menor valor possível
var menor = Number.POSITIVE_INFINITY; // inicializa com maior valor possível

for (var i = 1; i <= 10; i++) {
    var numero = parseInt(prompt("Digite o " + i + "º número inteiro:"));

    if (numero > maior) {
        maior = numero;
    }

    if (numero < menor) {
        menor = numero;
    }
}

alert("O maior número digitado é: " + maior);
alert("O menor número digitado é: " + menor);
