import { atualizarSaldo, getSaldo } from "../components/saldo-component.js";
import TipoTransacao from "../types/TipoTransacao.js";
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
    let saldo = getSaldo();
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
    atualizarSaldo(saldo);
    // elementoSaldo.textContent = formatarMoeda(saldo);
    elementoFormulario.reset();
});
