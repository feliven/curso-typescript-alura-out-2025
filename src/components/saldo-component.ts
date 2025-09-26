import { formatarMoeda, formatarData } from "../utils/formatters.js";
import FormatoData from "../types/FormatoData.js";

export let saldo: number = 3000;

export const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement;
const elementoDataAcesso = document.querySelector(".block-saldo time") as HTMLElement;

const dataAcesso: Date = new Date();
elementoDataAcesso.textContent = formatarData(dataAcesso, FormatoData.DIASEMANA_DIA_MES_ANO);

export function getSaldo(): number {
  return saldo;
}

atualizarSaldo(saldo);

export function atualizarSaldo(novoSaldo): void {
  saldo = novoSaldo;
  elementoSaldo.textContent = formatarMoeda(saldo);
}
