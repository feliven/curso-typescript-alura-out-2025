import Extrato from "../types/Extrato.js";
import { formatarMoeda, formatarData } from "../utils/formatters.js";
import FormatoData from "../types/FormatoData.js";
import TipoTransacao from "../types/TipoTransacao.js";
Extrato.setExtrato();
let itensExtrato = Extrato.getExtrato() ?? [];
const elementoRegistroTransacoes = document.querySelector(".registro-transacoes");
const renderizarExtrato = {
    getGruposDeTransacoesPorMes() {
        const gruposDeTransacoesPorMes = [];
        // const listaItensExtratoPorMes = structuredClone(itensExtrato);
        // normaliza data para formato Date (está salvando como string ISO 8601 e confundindo JavaScript)
        const listaItensExtratoPorMes = itensExtrato.map((item) => ({
            ...item,
            data: new Date(item.data),
        }));
        const transacoesOrdenadas = listaItensExtratoPorMes.sort((t1, t2) => t2.data.getTime() - t1.data.getTime());
        let labelMesAtualTransacoes = "";
        transacoesOrdenadas.forEach((transacao) => {
            let labelMesItensExtrato = formatarData(transacao.data, FormatoData.MES_POR_EXTENSO);
            if (labelMesAtualTransacoes != labelMesItensExtrato) {
                labelMesAtualTransacoes = labelMesItensExtrato;
                gruposDeTransacoesPorMes.push({ label: labelMesItensExtrato, transacoes: [] });
            }
            gruposDeTransacoesPorMes.at(-1).transacoes.push(transacao);
        });
        console.log(transacoesOrdenadas);
        // Extrato.setExtrato();
        return gruposDeTransacoesPorMes;
    },
    exibirExtrato() {
        /* A estrutura do item do extrato é:
        <div class="registro-transacoes">
            <div class="transacoes-group">
                <strong class="mes-group">Setembro</strong>
                <div class="transacao-item">
                    <div class="transacao-info">
                        <span class="tipo">Transferência</span>
                        <strong class="valor">-R$ 36,00</strong>
                    </div>
                    <time class="data">04/09</time>   */
        elementoRegistroTransacoes.innerHTML = "";
        let gruposDeTransacoesPorMes = this.getGruposDeTransacoesPorMes();
        gruposDeTransacoesPorMes.forEach((grupoTransacoesNoMes) => {
            const grupoTransacoes = document.createElement("div");
            grupoTransacoes.classList.add("transacoes-group");
            const grupoMes = document.createElement("strong");
            grupoMes.classList.add("mes-group");
            grupoMes.innerHTML = grupoTransacoesNoMes.label;
            grupoTransacoes.appendChild(grupoMes);
            let itemTransacao;
            grupoTransacoesNoMes.transacoes.forEach((item) => {
                itemTransacao = document.createElement("div");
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
                grupoTransacoes.appendChild(itemTransacao);
            });
            elementoRegistroTransacoes.appendChild(grupoTransacoes);
        });
    },
};
Extrato.setExtrato();
if (itensExtrato.length === 0) {
    elementoRegistroTransacoes.innerHTML = "Extrato VAZIO";
}
else {
    renderizarExtrato.getGruposDeTransacoesPorMes();
    renderizarExtrato.exibirExtrato();
}
export default renderizarExtrato;
