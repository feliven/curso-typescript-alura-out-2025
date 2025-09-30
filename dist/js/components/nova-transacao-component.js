import SaldoComponent from "../components/saldo-component.js";
import renderizarExtrato from "../components/extrato-component.js";
import Conta from "../types/Conta.js";
const elementoFormulario = document.querySelector(".block-nova-transacao form");
elementoFormulario.addEventListener("submit", (evento) => {
    try {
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
        const dataTransacao = new Date(elementoDataTransacao.value + " 00:00:00");
        const novaTransacao = {
            tipoTransacao: tipoTransacao,
            valor: valorTransacao,
            data: dataTransacao,
        };
        Conta.registrarNovaTransacao(novaTransacao);
        renderizarExtrato.exibirExtrato();
        SaldoComponent.atualizarSaldo();
        elementoFormulario.reset();
    }
    catch (error) {
        alert(error.message);
    }
});
