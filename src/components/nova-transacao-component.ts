import SaldoComponent from "../components/saldo-component.js";
import renderizarExtrato from "../components/extrato-component.js";
import Conta from "../types/Conta.js";
import TipoTransacao from "../types/TipoTransacao.js";
import Transacao from "../types/Transacao.js";

const elementoFormulario = document.querySelector(".block-nova-transacao form") as HTMLFormElement;

elementoFormulario.addEventListener("submit", (evento) => {
  try {
    evento.preventDefault();
    if (!elementoFormulario.checkValidity()) {
      alert("Preencha todos os campos");
      return;
    }

    const elementoTipoTransacao = document.getElementById("tipoTransacao") as HTMLSelectElement;
    const elementoValorTransacao = document.getElementById("valor") as HTMLInputElement;
    const elementoDataTransacao = document.getElementById("data") as HTMLInputElement;

    const tipoTransacao: TipoTransacao = elementoTipoTransacao.value as TipoTransacao;
    const valorTransacao: number = elementoValorTransacao.valueAsNumber;
    const dataTransacao: Date = new Date(elementoDataTransacao.value + " 00:00:00");

    const novaTransacao: Transacao = {
      tipoTransacao: tipoTransacao,
      valor: valorTransacao,
      data: dataTransacao,
    };

    Conta.registrarNovaTransacao(novaTransacao);

    renderizarExtrato.exibirExtrato();

    SaldoComponent.atualizarSaldo();

    elementoFormulario.reset();
  } catch (error) {
    alert(error.message);
  }
});
