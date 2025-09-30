// puxa extrato salvo no localStorage normalizando a data para formato Date
// caso contrário, ele salva data ISO 8601 como string e confunde JavaScript
let itensExtrato = JSON.parse(localStorage.getItem("itensExtrato"), (key, value) => {
    if (key === "data") {
        return new Date(value);
    }
    return value;
}) || [];
const Extrato = {
    adicionarTransacaoAoExtrato(transacao) {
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
        /* if (itensExtrato.length === 0) {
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
    
          this.adicionarTransacaoAoExtrato(transacao1);
          this.adicionarTransacaoAoExtrato(transacao2);
          this.adicionarTransacaoAoExtrato(transacao3);
          this.adicionarTransacaoAoExtrato(transacao4);
    
          this.atualizarExtrato();
        } */
    },
};
export default Extrato;
