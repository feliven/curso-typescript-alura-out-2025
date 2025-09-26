let saldo: number = 3000;

const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement;
const elementoDataAcesso = document.querySelector(".block-saldo time") as HTMLElement;

elementoSaldo.textContent = formatarMoeda(saldo);

const dataAcesso: Date = new Date();
elementoDataAcesso.textContent = formatarData(dataAcesso, FormatoData.DIASEMANA_DIA_MES_ANO);
