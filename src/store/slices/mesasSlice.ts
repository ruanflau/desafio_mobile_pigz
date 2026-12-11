import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Mesa } from '../../models/Mesa';
import { buscarMesas } from '../../services/mesaService';

/**
 * Slice de mesas: guarda TODAS as mesas vindas da API e o estado da requisição.
 * Filtros, pesquisa e paginação NÃO ficam aqui: eles são calculados a partir
 * desta lista no ViewModel, sem duplicar dados no Redux.
 */

export type StatusRequisicao = 'ocioso' | 'carregando' | 'sucesso' | 'erro';

export interface MesasState {
  itens: Mesa[];
  status: StatusRequisicao;
  erro: string | null;
  atualizadoEm: number | null; // momento (ms) da última busca bem-sucedida
}

const initialState: MesasState = {
  itens: [],
  status: 'ocioso',
  erro: null,
  atualizadoEm: null,
};

/**
 * Thunk assíncrono: chama o service e, conforme o resultado, o Redux dispara
 * automaticamente as ações carregarMesas.pending / fulfilled / rejected.
 */
export const carregarMesas = createAsyncThunk('mesas/carregar', buscarMesas);

const mesasSlice = createSlice({
  name: 'mesas',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(carregarMesas.pending, state => {
        state.status = 'carregando';
        state.erro = null;
      })
      .addCase(carregarMesas.fulfilled, (state, action) => {
        state.status = 'sucesso';
        state.itens = action.payload;
        state.atualizadoEm = Date.now();
      })
      .addCase(carregarMesas.rejected, (state, action) => {
        // Em caso de erro, as mesas antigas (vindas do AsyncStorage) continuam na tela.
        state.status = 'erro';
        state.erro = action.error.message ?? 'Erro ao carregar mesas';
      });
  },
});

export default mesasSlice.reducer;
