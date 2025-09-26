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
        case TipoTransacao.DEPOSITO:
            saldo += novaTransacao.valor;
            break;
        case TipoTransacao.TRANSFERENCIA:
        case TipoTransacao.PAG_BOLETO:
            saldo -= novaTransacao.valor;
            break;
        default:
            alert("ERRO");
            break;
    }
    console.log(novaTransacao);
    elementoSaldo.textContent = saldo.toLocaleString("pt-br", { currency: "BRL", style: "currency" });
    elementoFormulario.reset();
});
