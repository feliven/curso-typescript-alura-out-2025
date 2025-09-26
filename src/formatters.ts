function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-br", { currency: "BRL", style: "currency" });
}

function formatarData(data: Date): string {
  return data.toLocaleString("pt-br", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
