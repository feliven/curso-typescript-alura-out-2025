let saldo = 3000;

const elementoSaldo = document.querySelector(".saldo-valor .valor");

elementoSaldo.textContent = "R$ " + saldo;

function atualizarSaldo(saldo) {
  const saldoInt = parseInt(saldo);
  elementoSaldo.textContent = "R$ " + saldoInt;
}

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
  const valorTransacao = elementoValorTransacao.value;
  const dataTransacao = elementoDataTransacao.value;

  const novaTransacao = {
    tipoTransacao: tipoTransacao,
    valor: parseFloat(valorTransacao),
    data: dataTransacao,
  };

  switch (tipoTransacao) {
    case "Depósito":
      saldo += novaTransacao.valor;
      break;

    case "Transferência":
      saldo -= novaTransacao.valor;
      break;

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

document.addEventListener("click", () => {});
