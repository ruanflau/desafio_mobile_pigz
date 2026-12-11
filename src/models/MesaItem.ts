import type { Mesa, StatusMesa } from './Mesa';

/*
    Mesa pronta para a tela: os dados da API + o que foi calculado no
    ViewModel (status e minutos sem pedido no momento atual).
 */
export interface MesaItem {
  mesa: Mesa;
  status: StatusMesa;
  minutosSemPedido: number | null;
}
