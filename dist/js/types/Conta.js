import TipoTransacao from "./TipoTransacao.js";
import Extrato from "../types/Extrato.js";
// localStorage.setItem("saldo", JSON.stringify("3000"));
let saldo = parseFloat(JSON.parse(localStorage.getItem("saldo"))) || 0;
function debitar(valor) {
    if (valor <= 0) {
        throw new Error("Valor debitado deve ser MAIOR QUE ZERO");
    }
    else if (valor > saldo) {
        throw new Error("Valor debitado deve ser MENOR QUE SALDO");
    }
    saldo -= valor;
    saldo = parseFloat(saldo.toFixed(2));
}
function depositar(valor) {
    if (valor <= 0) {
        throw new Error("Valor a ser depositado deve ser MAIOR QUE ZERO");
    }
    else {
    }
    saldo += valor;
    saldo = parseFloat(saldo.toFixed(2));
}
const Conta = {
    getSaldo() {
        return saldo;
    },
    atualizarSaldo() {
        localStorage.setItem("saldo", saldo.toString());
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
        this.atualizarSaldo();
        Extrato.adicionarTransacaoExtrato(novaTransacao);
    },
};
Conta.atualizarSaldo();
export default Conta;
