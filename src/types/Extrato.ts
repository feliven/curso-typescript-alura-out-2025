import Transacao from "./Transacao.js";
import TipoTransacao from "./TipoTransacao.js";

// puxa extrato salvo no localStorage
let itensExtrato = JSON.parse(localStorage.getItem("itensExtrato")) || [];

const Extrato = {
  adicionarTransacaoExtrato(transacao: Transacao): void {
    itensExtrato.push(transacao);
    this.atualizarExtrato();
  },

  atualizarExtrato(): void {
    localStorage.setItem("itensExtrato", JSON.stringify(itensExtrato));
  },

  getExtrato(): Transacao[] {
    return itensExtrato;
  },

  setExtrato(): void {
    // if para desativar condição e permitir extrato vazio
    if (itensExtrato.length < 0) {
      const transacao1: Transacao = {
        tipoTransacao: TipoTransacao.TRANSFERENCIA,
        valor: 36,
        data: new Date("Jan 12 2025"),
      };
      const transacao2: Transacao = {
        tipoTransacao: TipoTransacao.TRANSFERENCIA,
        valor: 58,
        data: new Date("Jan 5 2025"),
      };
      const transacao3: Transacao = {
        tipoTransacao: TipoTransacao.TRANSFERENCIA,
        valor: 50,
        data: new Date("June 30 2025"),
      };
      const transacao4: Transacao = { tipoTransacao: TipoTransacao.DEPOSITO, valor: 86, data: new Date("Sept 8 2025") };

      this.adicionarTransacaoExtrato(transacao1);
      this.adicionarTransacaoExtrato(transacao2);
      this.adicionarTransacaoExtrato(transacao3);
      this.adicionarTransacaoExtrato(transacao4);

      this.atualizarExtrato();
    }
  },
};

export default Extrato;
