const linhas = parseInt(prompt("Digite o número de linhas do triângulo:"));

for (var i = 1; i <= linhas; i++) {
    var linha = "";

    // adiciona os asteriscos
    for (var j = 1; j <= i; j++) {
        linha += "*";
    }

    alert(linha + "\n"); // adiciona uma linha em branco após cada linha
}
