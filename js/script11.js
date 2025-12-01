var maiorDeIdade = 0;

for (var i = 1; i <= 10; i++) {
    var idade = parseInt(prompt("Digite a idade da " + i + "ª pessoa:"));

    if (idade >= 18) {
        maiorDeIdade++;
    }
}

alert("Quantidade de pessoas maiores de idade: " + maiorDeIdade);
