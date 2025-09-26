let saldo = 3000;
const elementoSaldo = document.querySelector(".saldo-valor .valor");
elementoSaldo.textContent = "R$ " + saldo;
const elementoFormulario = document.querySelector(".block-nova-transacao form");
elementoFormulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!elementoFormulario.checkValidity()) {
        alert("Preencha todos os campos");
        return;
    }
    const elementoTipoTransacao = document.getElementById("tipoTransacao");
    const elementoValorTransacao = document.getElementById("valor");
    const elementoDataTransacao = document.getElementById("data");
    const tipoTransacao = elementoTipoTransacao.value;
    const valorTransacao = elementoValorTransacao.valueAsNumber;
    const dataTransacao = new Date(elementoDataTransacao.value);
    const novaTransacao = {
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
