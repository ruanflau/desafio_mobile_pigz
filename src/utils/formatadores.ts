/*
    Formata um número como moeda brasileira: 34.5 -> "R$34,50".
    Feito à mão (sem Intl) para funcionar igual em qualquer aparelho
 */

export function formatarMoeda(valor: number): string {
  const [inteiro, centavos] = valor.toFixed(2).split('.');
  const inteiroComPontos = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$${inteiroComPontos},${centavos}`;
}

/* 
Formata minutos: 9 -> "9min", 75 -> "1h15min". 
*/

export function formatarMinutos(minutos: number): string {
  if (minutos < 60) {
    return `${minutos}min`;
  }
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `${horas}h` : `${horas}h${resto}min`;
}
