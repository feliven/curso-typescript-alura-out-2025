import { formatarMoeda, formatarData } from "../utils/formatters.js";
import FormatoData from "../types/FormatoData.js";
import Conta from "../types/Conta.js";
const elementoSaldo = document.querySelector(".saldo-valor .valor");
const elementoDataAcesso = document.querySelector(".block-saldo time");
elementoDataAcesso.textContent = formatarData(Conta.getDataAcesso(), FormatoData.DIASEMANA_DIA_MES_ANO);
Conta.atualizarSaldo();
renderizarSaldo();
function renderizarSaldo() {
    elementoSaldo.textContent = formatarMoeda(Conta.getSaldo());
}
const SaldoComponent = {
    atualizarSaldo() {
        renderizarSaldo();
    },
};
export default SaldoComponent;
