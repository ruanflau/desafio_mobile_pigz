import { useCallback, useEffect, useMemo, useState } from 'react';
import { getStatusMesa, minutosSemPedido } from '../models/Mesa';
import type { MesaItem } from '../models/MesaItem';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { carregarMesas } from '../store/slices/mesasSlice';

// De quanto em quanto tempo os minutos e os status são recalculados.
const INTERVALO_RELOGIO_MS = 30_000;

/*
    ViewModel da tela de mesas: toda a lógica da tela fica aqui, e a View só
    desenha o que recebe. Nas próximas etapas entram paginação, pesquisa e filtros.
*/
export function useMesasViewModel() {
  const dispatch = useAppDispatch();
  const { itens, status, erro } = useAppSelector(state => state.mesas);

  /*
   "Relógio" da tela: muda a cada 30 s para os minutos e cores se atualizarem
   sozinhos (uma mesa verde vira vermelha ao passar de 15 min sem pedido).
*/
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

  return {
    mesas,
    carregando: status === 'carregando',
    erro,
    recarregar,
  };
}
