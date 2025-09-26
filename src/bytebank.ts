let saldo: number = 3000;

const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement;

elementoSaldo.textContent = "R$ " + saldo;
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

  const tipoTransacao = elementoTipoTransacao.value;
  const valorTransacao: number = elementoValorTransacao.valueAsNumber;
  const dataTransacao: Date = new Date(elementoDataTransacao.value);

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

/* function atualizarSaldo(saldo) {
  const saldoInt = parseInt(saldo);
  elementoSaldo.textContent = "R$ " + saldoInt;
} */

export {};
