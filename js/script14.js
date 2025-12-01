const nomes = [];

// Lê 5 nomes
for (var i = 0; i < 5; i++) {
    nomes.push(prompt("Digite o " + (i + 1) + "º nome:"));
}

// Exibe os nomes em ordem invertida
console.log("Nomes na ordem invertida:");
for (var i = nomes.length - 1; i >= 0; i--) {
    alert(nomes[i]);
}
