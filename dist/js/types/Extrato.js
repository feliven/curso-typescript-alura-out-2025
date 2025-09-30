import TipoTransacao from "./TipoTransacao.js";
// puxa extrato salvo no localStorage
let itensExtrato = JSON.parse(localStorage.getItem("itensExtrato")) || [];
const Extrato = {
    adicionarTransacaoExtrato(transacao) {
        itensExtrato.push(transacao);
        this.atualizarExtrato();
    },
    atualizarExtrato() {
        localStorage.setItem("itensExtrato", JSON.stringify(itensExtrato));
    },
    getExtrato() {
        return itensExtrato;
    },
    setExtrato() {
        // if para desativar condição e permitir extrato vazio
        if (itensExtrato.length < 0) {
            const transacao1 = {
                tipoTransacao: TipoTransacao.TRANSFERENCIA,
                valor: 36,
                data: new Date("Jan 12 2025"),
            };
            const transacao2 = {
                tipoTransacao: TipoTransacao.TRANSFERENCIA,
                valor: 58,
                data: new Date("Jan 5 2025"),
            };
            const transacao3 = {
                tipoTransacao: TipoTransacao.TRANSFERENCIA,
                valor: 50,
                data: new Date("June 30 2025"),
            };
            const transacao4 = { tipoTransacao: TipoTransacao.DEPOSITO, valor: 86, data: new Date("Sept 8 2025") };
            this.adicionarTransacaoExtrato(transacao1);
            this.adicionarTransacaoExtrato(transacao2);
            this.adicionarTransacaoExtrato(transacao3);
            this.adicionarTransacaoExtrato(transacao4);
            this.atualizarExtrato();
        }
    },
};
export default Extrato;
