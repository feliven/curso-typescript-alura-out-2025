let novoSaldo = 3000;
let nome: string = "";
let isPago: boolean = true;

const lista: number[] = [];

type Transacao = {
  tipoTransacao: TipoTransacao;
  valor: number;
  data: Date;
};

enum TipoTransacao {
  DEPOSITO = "Depósito",
  TRANSFERENCIA = "Transferência",
  PAG_BOLETO = "Pagamento de Boleto",
}

const novaTransacao: Transacao = {
  tipoTransacao: TipoTransacao.DEPOSITO,
  valor: 0,
  data: new Date(),
};

console.log(novaTransacao);
