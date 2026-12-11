import { api } from './api';
import type { Mesa } from '../models/Mesa';

/*
    Única parte do app que sabe falar com a API de mesas.
    Quem precisar das mesas chama esta função e não sabe (nem precisa saber)
*/
export async function buscarMesas(): Promise<Mesa[]> {
  const resposta = await api.get<Mesa[]>('/mesas');
  return resposta.data;
}
