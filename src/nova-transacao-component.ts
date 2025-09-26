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
