var a = 0; // primeiro termo
var b = 1; // segundo termo

alert("Sequência de Fibonacci (10 primeiros termos):");

for (var i = 1; i <= 10; i++) {
    alert(a);
    var proximo = a + b;
    a = b;
    b = proximo;
}
