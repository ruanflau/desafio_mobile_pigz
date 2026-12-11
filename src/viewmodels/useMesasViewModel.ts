import { useCallback, useEffect, useMemo, useState } from 'react';
import { getStatusMesa, minutosSemPedido } from '../models/Mesa';
import type { MesaItem } from '../models/MesaItem';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { carregarMesas } from '../store/slices/mesasSlice';

// De quanto em quanto tempo os minutos e os status são recalculados
const INTERVALO_RELOGIO_MS = 30_000;

// Quantas mesas são renderizadas a cada chegada no fim da lista
export const MESAS_POR_PAGINA = 20;

/*
  ViewModel da tela de mesas: toda a lógica da tela fica aqui, e a View só
  desenha o que recebe. Nas próximas etapas entram pesquisa e filtros.
 */
export function useMesasViewModel() {
  const dispatch = useAppDispatch();
  const { itens, status, erro } = useAppSelector(state => state.mesas);

  // "Relógio" da tela: muda a cada 30 s para os minutos e cores se atualizarem sozinhos
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setAgora(Date.now()), INTERVALO_RELOGIO_MS);
    return () => clearInterval(id); // limpa o timer quando a tela sai
  }, []);

  // Busca as mesas na API ao abrir a tela.
  const recarregar = useCallback(() => {
    dispatch(carregarMesas());
  }, [dispatch]);
  useEffect(recarregar, [recarregar]);

  // Calcula status e minutos de cada mesa uma única vez por "tique" do relógio.
  // useMemo: só refaz a conta quando as mesas ou o relógio mudam.
  const mesas: MesaItem[] = useMemo(
    () =>
      itens.map(mesa => ({
        mesa,
        status: getStatusMesa(mesa, agora),
        minutosSemPedido: minutosSemPedido(mesa, agora),
      })),
    [itens, agora],
  );

  // Scroll infinito: todas as mesas já estão no Redux, mas só as primeiras 20 são renderizadas
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(MESAS_POR_PAGINA);

  const mesasVisiveis = useMemo(
    () => mesas.slice(0, quantidadeVisivel),
    [mesas, quantidadeVisivel],
  );

  const temMais = quantidadeVisivel < mesas.length;

  const carregarMais = useCallback(() => {
    // Math.min: nunca passa do total, mesmo se o fim da lista disparar 2 vezes.
    setQuantidadeVisivel(atual =>
      Math.min(atual + MESAS_POR_PAGINA, mesas.length),
    );
  }, [mesas.length]);

  return {
    mesas: mesasVisiveis,
    totalMesas: mesas.length,
    temMais,
    carregarMais,
    carregando: status === 'carregando',
    erro,
    recarregar,
  };
}
