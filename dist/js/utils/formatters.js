import FormatoData from "../types/FormatoData.js";
export function formatarMoeda(valor) {
    return valor.toLocaleString("pt-br", { currency: "BRL", style: "currency" });
}
export function formatarData(data, formato = FormatoData.PADRAO) {
    switch (formato) {
        case FormatoData.DIASEMANA_DIA_MES_ANO:
            return data.toLocaleString("pt-br", {
                weekday: "long",
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
            });
        case FormatoData.DIA_MES:
            return data.toLocaleString("pt-br", {
                day: "2-digit",
                month: "2-digit",
            });
        case FormatoData.MES_POR_EXTENSO:
            return data.toLocaleString("pt-br", {
                month: "long",
                year: "numeric",
            });
        case FormatoData.PADRAO:
        default:
            return data.toLocaleString("pt-br");
    }
}
