/*
    Model: descreve o formato dos dados de uma mesa e as regras que dependem só desses dados (status, tempo, valor total).
    Não importa nada de React: é TypeScript puro, fácil de testar.
 */

/** Uma comanda é o "pedido" de uma pessoa ou grupo dentro da mesa. */
export interface Comanda {
  id: number;
  cliente: string | null; // null = comanda sem nome
  pessoas: number;
  valor: number; // total consumido, em reais
}

/** Formato exato que a API devolve para cada mesa. */
export interface Mesa {
  id: string; // o json-server sempre devolve o id como texto ("5")
  numero: number;
  atendente: string | null; // null = mesa livre, ninguém atendendo
  comandas: Comanda[]; // vazio = mesa livre
  abertaEm: string | null; // data ISO em que a mesa foi aberta
  ultimoPedidoEm: string | null; // data ISO do último pedido (null = nenhum pedido)
}

/** Os 4 estados possíveis, cada um com uma cor seguindo o protótipo. */
export type StatusMesa = 'livre' | 'em_atendimento' | 'sem_pedido' | 'ociosa';

/** A partir de quantos minutos sem pedido a mesa é considerada ociosa. */
export const LIMITE_OCIOSIDADE_MIN = 15;

/** Minutos passados desde uma data ISO até "agora". */
function minutosDesde(dataIso: string, agora: number): number {
  return Math.max(0, Math.floor((agora - new Date(dataIso).getTime()) / 60000));
}

/**
 * Há quanto tempo a mesa está sem fazer novo pedido.
 * Se ainda não houve pedido, conta desde a abertura da mesa.
 * Devolve null para mesa livre.
 */
export function minutosSemPedido(
  mesa: Mesa,
  agora: number = Date.now(),
): number | null {
  const referencia = mesa.ultimoPedidoEm ?? mesa.abertaEm;
  return referencia ? minutosDesde(referencia, agora) : null;
}

/** Soma o valor de todas as comandas da mesa. */
export function valorTotal(mesa: Mesa): number {
  return mesa.comandas.reduce((soma, comanda) => soma + comanda.valor, 0);
}

/** Soma as pessoas de todas as comandas da mesa. */
export function totalPessoas(mesa: Mesa): number {
  return mesa.comandas.reduce((soma, comanda) => soma + comanda.pessoas, 0);
}

/**
    Decide o status da mesa.
        "if": primeiro livre, depois sem pedido, depois ociosa.
 */
export function getStatusMesa(
  mesa: Mesa,
  agora: number = Date.now(),
): StatusMesa {
  if (mesa.comandas.length === 0) {
    return 'livre';
  }
  if (mesa.ultimoPedidoEm === null) {
    return 'sem_pedido';
  }
  const minutos = minutosSemPedido(mesa, agora) ?? 0;
  return minutos >= LIMITE_OCIOSIDADE_MIN ? 'ociosa' : 'em_atendimento';
}
