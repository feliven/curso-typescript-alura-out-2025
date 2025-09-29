import Transacao from "./Transacao.js";
import TipoTransacao from "./TipoTransacao.js";

// puxa extrato salvo no localStorage
let itensExtrato = JSON.parse(localStorage.getItem("itensExtrato")) || [];

const Extrato = {
  adicionarTransacaoExtrato(transacao): void {
    itensExtrato.push(transacao);
    Extrato.atualizarExtrato();
  },

  atualizarExtrato(): void {
    localStorage.setItem("itensExtrato", JSON.stringify(itensExtrato));
  },

  getExtrato(): Transacao[] {
    return itensExtrato;
  },

  setExtrato(): void {
    itensExtrato.length = 0;

    const transacao1: Transacao = { tipoTransacao: TipoTransacao.TRANSFERENCIA, valor: 36, data: new Date() };
    const transacao2: Transacao = { tipoTransacao: TipoTransacao.TRANSFERENCIA, valor: 58, data: new Date() };
    const transacao3: Transacao = { tipoTransacao: TipoTransacao.TRANSFERENCIA, valor: 50, data: new Date() };
    const transacao4: Transacao = { tipoTransacao: TipoTransacao.DEPOSITO, valor: 86, data: new Date() };

    Extrato.adicionarTransacaoExtrato(transacao1);
    Extrato.adicionarTransacaoExtrato(transacao2);
    Extrato.adicionarTransacaoExtrato(transacao3);
    Extrato.adicionarTransacaoExtrato(transacao4);

    // itensExtrato.push(...novaLista);
    Extrato.atualizarExtrato();
  },
};

export default Extrato;
