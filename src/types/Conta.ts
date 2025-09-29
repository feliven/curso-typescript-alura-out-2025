import Transacao from "./Transacao.js";
import TipoTransacao from "./TipoTransacao.js";
import Extrato from "../types/Extrato.js";
import GrupoItensExtratoPorMes from "../types/GrupoItensExtratoPorMes.js";
import FormatoData from "../types/FormatoData.js";
import { formatarData } from "../utils/formatters.js";

// localStorage.setItem("saldo", JSON.stringify("3000"));

let saldo: number = parseFloat(JSON.parse(localStorage.getItem("saldo")));

function debitar(valor: number): void {
  if (valor <= 0) {
    throw new Error("Valor debitado deve ser MAIOR QUE ZERO");
  } else if (valor > saldo) {
    throw new Error("Valor debitado deve ser MENOR QUE SALDO");
  }

  saldo -= valor;
}

function depositar(valor: number): void {
  if (valor <= 0) {
    throw new Error("Valor a ser depositado deve ser MAIOR QUE ZERO");
  } else {
  }

  saldo += valor;
}

const Conta = {
  getSaldo() {
    return saldo;
  },

  atualizarSaldo(): void {
    localStorage.setItem("saldo", saldo.toString());
  },

  getDataAcesso() {
    return new Date();
  },

  getGruposDeTransacoesPorMes(): GrupoItensExtratoPorMes[] {
    let itensExtrato = Extrato.getExtrato();

    const gruposDeTransacoesPorMes: GrupoItensExtratoPorMes[] = [];

    const listaItensExtratoPorMes: Transacao[] = structuredClone(itensExtrato);

    const transacoesOrdenadas: Transacao[] = listaItensExtratoPorMes.sort(
      (t1, t2) => t2.data.getTime() - t1.data.getTime()
    );

    console.log(transacoesOrdenadas);

    let labelMesAtualTransacoes: string = "";

    for (let transacao of transacoesOrdenadas) {
      let labelMesItensExtrato: string = formatarData(transacao.data, FormatoData.MES_POR_EXTENSO);
      if (labelMesAtualTransacoes != labelMesItensExtrato) {
        labelMesAtualTransacoes = labelMesItensExtrato;
        gruposDeTransacoesPorMes.push({ label: labelMesItensExtrato, transacoes: [] });
      }
      gruposDeTransacoesPorMes.at(-1).transacoes.push(transacao);
    }
    return gruposDeTransacoesPorMes;
  },

  registrarNovaTransacao(novaTransacao: Transacao): void {
    switch (novaTransacao.tipoTransacao) {
      case TipoTransacao.DEPOSITO:
        depositar(novaTransacao.valor);
        break;

      case TipoTransacao.TRANSFERENCIA:
      case TipoTransacao.PAG_BOLETO:
        debitar(novaTransacao.valor);
        break;

      default:
        throw new Error("ERRO");
    }

    console.log(this.getGruposDeTransacoesPorMes());

    this.atualizarSaldo();
    Extrato.adicionarTransacaoExtrato(novaTransacao);
  },
};

export default Conta;
