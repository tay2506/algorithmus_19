alert("vamos ver se os numeros sao divisiveis por 5?")
let n1 = Number(prompt("Digite o primeiro número:"));
let n2 = Number(prompt("Digite o segundo número:"));
let n3 = Number(prompt("Digite o terceiro número:"));
let soma = n1 + n2 + n3;
if (soma % 5 == 0){
    document.getElementById("resultado").innerHTML =
    "A soma é " + soma + " e é divisível por 5.";
}else{
    document.getElementById("resultado").innerHTML =
    "A soma é " + soma + " e NÃO é divisível por 5.";
    }
