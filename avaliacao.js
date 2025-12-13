const escolha = Number(prompt('Digite 1, 2, 3, 4, 5'))


//Se 1 - Peça uma temperatura em graus Celsius e converta para Fahrenheit usando a fórmula: F = (9 * C + 160) / 5.
if (escolha == 1) {
    function fahrenheitToCelsius(fahrenheit) {
        return (fahrenheit - 32) * 5 / 9;
    }

    let fahrenheit = 100;

    let celsius = fahrenheitToCelsius(fahrenheit);
    console.log(`${fahrenheit}°F is ${celsius}°C`);


    //Se 2- Peça dois números e diga qual é o maior.
} else if (escolha == 2) {

    const numero1 = Number(prompt("Digite o primeiro número: "))

    const numero2 = Number(prompt("Digite o segundo número: "))



    if (numero1 > numero2) {


        alert("O maior número é: " + numero1)

    } else if (numero2 > numero1) {

        alert("O maior número é: " + numero2)
    } else {
        alert("Os dois números são iguais.")
    }

    //Se 3 - Peça o peso de 5 pessoas e calcule a média dos pesos. (Utilize estrutura de repetição)
} else if (escolha == 3) {

    let soma = 0

    for (let i = 1; i <= 5; i++) {

    } let peso = prompt("Digite o peso")

    let media = soma / 5

    alert("A media dos 5 pesos é:")

    //Se 4 - Peça três números e diga qual é o menor.
} else if (escolha == 4) {

    let num1 = lerNumero("Digite o primeiro número:");
    if (num1 === null) return;
    let num2 = lerNumero("Digite o segundo número:");
    if (num2 === null) return;
    let num3 = lerNumero("Digite o terceiro número:");
    if (num3 === null) return;

    let maior = Math.max(num1, num2, num3);

    alert(`O maior número é: ${maior}`);


    //Se 5 -Peça a quantidade de termos da sequência de Fibonacci e imprima até esse termo.
} else if (escolha == 5) {

    function fibonacci() {
        let termo = parseInt(document.getElementById('numero').value);
        let resposta = document.getElementById('resposta');
        let penultimo = 0, ultimo = 1;
        let numero;
    }
    if (termo <= 2)
        numero = termo - 1;
    else {
        count = 3;
        while (count <= termo)
            numero = ultimo + penultimo;
        penultimo = ultimo;
        ultimo = numero;
        count++;
    }


    resposta.innerHTML = numero;
}