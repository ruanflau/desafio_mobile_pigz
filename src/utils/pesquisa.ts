import type { MesaItem } from '../models/MesaItem';

// Deixa o texto comparável: minúsculo e sem acento.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD') // separa a letra do acento: "í" vira "i" + "´"
    .replace(/[\u0300-\u036f]/g, '') // remove os acentos soltos
    .toLowerCase()
    .trim();
}

/*
    Pesquisa avançada (enunciado): devolve as mesas em que o termo aparece no
    número da mesa, no nome de algum cliente ou no nome do atendente.
    Termo vazio devolve tudo.

 */
export function pesquisarMesas(itens: MesaItem[], termo: string): MesaItem[] {
  const busca = normalizar(termo);
  if (busca === '') {
    return itens;
  }

  return itens.filter(({ mesa }) => {
    if (String(mesa.numero).startsWith(busca)) {
      return true;
    }
    if (mesa.atendente && normalizar(mesa.atendente).includes(busca)) {
      return true;
    }
    return mesa.comandas.some(
      comanda =>
        comanda.cliente !== null && normalizar(comanda.cliente).includes(busca),
    );
  });
}
