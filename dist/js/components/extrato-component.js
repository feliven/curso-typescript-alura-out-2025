import Extrato from "../types/Extrato.js";
import { formatarMoeda, formatarData } from "../utils/formatters.js";
import FormatoData from "../types/FormatoData.js";
import TipoTransacao from "../types/TipoTransacao.js";
function exibirExtrato() {
    let itensExtrato = Extrato.getExtrato();
    console.log(itensExtrato);
    /* A estrutura do item do extrato é:
      <div class="transacao-item">
      <div class="transacao-info">
          <span class="tipo">Transferência</span>
          <strong class="valor">-R$ 36,00</strong>
      </div>
      <time class="data">04/09</time>
      </div>;  */
    const registroTransacoes = document.querySelector(".registro-transacoes");
    registroTransacoes.innerHTML = "";
    itensExtrato.forEach((item) => {
        const itemTransacao = document.createElement("div");
        itemTransacao.classList.add("transacao-item");
        const infoTransacao = document.createElement("div");
        infoTransacao.classList.add("transacao-info");
        const tipoTransacao = document.createElement("span");
        tipoTransacao.classList.add("tipo");
        tipoTransacao.innerHTML += item.tipoTransacao;
        const valorTransacao = document.createElement("strong");
        valorTransacao.classList.add("valor");
        switch (item.tipoTransacao) {
            case TipoTransacao.DEPOSITO:
                valorTransacao.innerHTML += formatarMoeda(item.valor);
                break;
            case TipoTransacao.TRANSFERENCIA:
            case TipoTransacao.PAG_BOLETO:
                valorTransacao.innerHTML += formatarMoeda(item.valor * -1);
                break;
            default:
                break;
        }
        const dataTransacao = document.createElement("time");
        dataTransacao.classList.add("data");
        dataTransacao.innerHTML += formatarData(item.data, FormatoData.DIA_MES);
        infoTransacao.appendChild(tipoTransacao);
        infoTransacao.appendChild(valorTransacao);
        itemTransacao.appendChild(infoTransacao);
        itemTransacao.appendChild(dataTransacao);
        console.log(itemTransacao);
        registroTransacoes.appendChild(itemTransacao);
    });
}
Extrato.setExtrato();
exibirExtrato();
export default exibirExtrato;
