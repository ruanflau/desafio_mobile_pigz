import type { StatusMesa } from '../models/Mesa';

/**
    Toda cor, fonte e espaçamento do app sai daqui.
    Nenhum componente deve ter "#EF5E1A" escrito direto no código.
    Se o design mudar, muda só este arquivo.
 */

export const cores = {
  primaria: '#EF5E1A', // laranja Pigz: seta de voltar, ícone de busca
  fundo: '#F2F2F2', // fundo da área da grade
  superficie: '#FFFFFF', // cabeçalho, busca, mesa livre
  texto: '#1F1F1F',
  textoSecundario: '#6B6B6B',
  borda: '#E4E4E4',
  chipAtivo: '#1F1F1F',
  chipAtivoTexto: '#FFFFFF',
};

/** Cor de fundo do card para cada status (hex vindos do Figma). */
export const coresStatus: Record<StatusMesa, string> = {
  livre: cores.superficie,
  em_atendimento: '#B8E5B8',
  ociosa: '#F29DA5',
  sem_pedido: '#F2E0AA',
};

/*
    Nomes das fontes = nomes dos arquivos .ttf (sem extensão)
 */
export const fontes = {
  regular: 'Poppins-Regular',
  media: 'Poppins-Medium',
  seminegrito: 'Poppins-SemiBold',
};

/** Escala de espaçamento: múltiplos de 4 mantêm o layout alinhado. */
export const espacos = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
};
