import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getStatusMesa, minutosSemPedido } from '../models/Mesa';
import type { MesaItem } from '../models/MesaItem';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { carregarMesas } from '../store/slices/mesasSlice';
import { pesquisarMesas } from '../utils/pesquisa';

/** De quanto em quanto tempo os minutos e os status são recalculados. */
const INTERVALO_RELOGIO_MS = 30_000;

/** Quantas mesas são renderizadas a cada chegada no fim da lista (enunciado: 20). */
export const MESAS_POR_PAGINA = 20;

/**
 * ViewModel da tela de mesas: toda a lógica da tela fica aqui, e a View só
 * desenha o que recebe. Na próxima etapa entram os filtros.
 */
export function useMesasViewModel() {
  const dispatch = useAppDispatch();
  const { itens, status, erro } = useAppSelector(state => state.mesas);

  // "Relógio" da tela: muda a cada 30 s para os minutos e cores se atualizarem
  // sozinhos (uma mesa verde vira vermelha ao passar de 15 min sem pedido).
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

  // Pesquisa: "termo" muda a cada letra digitada e mantém o campo responsivo.
  // useDeferredValue: o React adia o filtro pesado para depois de desenhar a
  // letra, então o teclado não trava em aparelho fraco.
  const [termo, setTermo] = useState('');
  const termoAdiado = useDeferredValue(termo);

  const mesasPesquisadas = useMemo(
    () => pesquisarMesas(mesas, termoAdiado),
    [mesas, termoAdiado],
  );

  // Scroll infinito: só as primeiras "quantidadeVisivel" mesas vão para a
  // FlatList. Ao chegar no fim, mostra mais 20.
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(MESAS_POR_PAGINA);

  const mesasVisiveis = useMemo(
    () => mesasPesquisadas.slice(0, quantidadeVisivel),
    [mesasPesquisadas, quantidadeVisivel],
  );

  const temMais = quantidadeVisivel < mesasPesquisadas.length;

  const carregarMais = useCallback(() => {
    // Math.min: nunca passa do total, mesmo se o fim da lista disparar 2 vezes.
    setQuantidadeVisivel(atual =>
      Math.min(atual + MESAS_POR_PAGINA, mesasPesquisadas.length),
    );
  }, [mesasPesquisadas.length]);

  // Nova pesquisa = lista nova: volta a mostrar só as primeiras 20.
  const alterarPesquisa = useCallback((texto: string) => {
    setTermo(texto);
    setQuantidadeVisivel(MESAS_POR_PAGINA);
  }, []);

  return {
    mesas: mesasVisiveis,
    totalMesas: mesas.length, // total sem pesquisa: 0 = ainda não há dados
    termo,
    alterarPesquisa,
    temMais,
    carregarMais,
    carregando: status === 'carregando',
    erro,
    recarregar,
  };
}
