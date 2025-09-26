var saldo = 3000;
var elementoSaldo = document.querySelector(".saldo-valor .valor");
elementoSaldo.textContent = "R$ " + saldo;
var elementoFormulario = document.querySelector(".block-nova-transacao form");
elementoFormulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!elementoFormulario.checkValidity()) {
        alert("Preencha todos os campos");
        return;
    }
    var elementoTipoTransacao = document.getElementById("tipoTransacao");
    var elementoValorTransacao = document.getElementById("valor");
    var elementoDataTransacao = document.getElementById("data");
    var tipoTransacao = elementoTipoTransacao.value;
    var valorTransacao = elementoValorTransacao.valueAsNumber;
    var dataTransacao = new Date(elementoDataTransacao.value);
    var novaTransacao = {
        tipoTransacao: tipoTransacao,
        valor: valorTransacao,
        data: dataTransacao,
    };
    switch (tipoTransacao) {
        case "Depósito":
            saldo += novaTransacao.valor;
            break;
        case "Transferência":
        case "Pagamento de Boleto":
            saldo -= novaTransacao.valor;
            break;
        default:
            alert("ERRO");
            break;
    }
    console.log(novaTransacao);
    elementoSaldo.textContent = "R$ " + saldo.toFixed(2);
    elementoFormulario.reset();
});
/* function atualizarSaldo(saldo) {
  const saldoInt = parseInt(saldo);
  elementoSaldo.textContent = "R$ " + saldoInt;
} */
