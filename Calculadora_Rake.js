// Calculadora simples de partida rakeada


let valorPartida = parseFloat(prompt("Digite o valor da partida:"));
let rakePercentual = parseFloat(prompt("Digite o rake (%):"));

if (isNaN(valorPartida) || isNaN(rakePercentual)) {
    alert("Por favor, digite valores válidos.");
} else {
    let valorRake = (valorPartida * rakePercentual) / 100;
    let valorFinal = valorPartida - valorRake;

    alert(
        "Valor da partida: R$ " + valorPartida.toFixed(2) + "\n" +
        "Rake (" + rakePercentual + "%): R$ " + valorRake.toFixed(2) + "\n" +
        "Valor final após rake: R$ " + valorFinal.toFixed(2)
    );
}