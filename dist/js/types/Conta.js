import TipoTransacao from "./TipoTransacao.js";
let saldo = 3000;
const Conta = {
    getSaldo() {
        return saldo;
    },
    getDataAcesso() {
        return new Date();
    },
    registrarNovaTransacao(novaTransacao) {
        switch (novaTransacao.tipoTransacao) {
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
    },
};
export default Conta;
