import TipoTransacao from "./TipoTransacao.js";
import Extrato from "../types/Extrato.js";
let saldo = 3000;
function debitar(valor) {
    if (valor <= 0) {
        throw new Error("Valor debitado deve ser MAIOR QUE ZERO");
    }
    else if (valor > saldo) {
        throw new Error("Valor debitado deve ser MENOR QUE SALDO");
    }
    saldo -= valor;
}
function depositar(valor) {
    if (valor <= 0) {
        throw new Error("Valor a ser depositado deve ser MAIOR QUE ZERO");
    }
    else {
    }
    saldo += valor;
}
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
                depositar(novaTransacao.valor);
                break;
            case TipoTransacao.TRANSFERENCIA:
            case TipoTransacao.PAG_BOLETO:
                debitar(novaTransacao.valor);
                break;
            default:
                throw new Error("ERRO");
        }
        Extrato.adicionarTransacaoExtrato(novaTransacao);
    },
};
export default Conta;
