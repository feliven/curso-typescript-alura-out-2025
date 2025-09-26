import { atualizarSaldo, getSaldo } from "../components/saldo-component.js";
import TipoTransacao from "../types/TipoTransacao.js";
import Transacao from "../types/Transacao.js";

const elementoFormulario = document.querySelector(".block-nova-transacao form") as HTMLFormElement;

elementoFormulario.addEventListener("submit", (evento) => {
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
  const dataTransacao: Date = new Date(elementoDataTransacao.value);

  const novaTransacao: Transacao = {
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
