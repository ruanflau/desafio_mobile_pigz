import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ListRenderItem,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BarraPesquisa } from '../components/BarraPesquisa';
import { Cabecalho } from '../components/Cabecalho';
import { MesaCard } from '../components/MesaCard';
import type { MesaItem } from '../models/MesaItem';
import { cores, espacos, fontes } from '../theme';
import { useMesasViewModel } from '../viewmodels/useMesasViewModel';

const COLUNAS = 3;

/**
 * View: tela "Mapa de atendimento". Só desenha; a lógica vem do ViewModel.
 */
export function MesasScreen() {
  const {
    mesas,
    totalMesas,
    termo,
    alterarPesquisa,
    temMais,
    carregarMais,
    carregando,
    erro,
    recarregar,
  } = useMesasViewModel();
  const insets = useSafeAreaInsets();

  // Responsividade: o tamanho do card sai da largura real da tela, então a grade
  // ocupa a tela inteira em qualquer aparelho e densidade de pixels.
  const { width } = useWindowDimensions();
  const tamanhoCard =
    (width - espacos.lg * 2 - espacos.sm * (COLUNAS - 1)) / COLUNAS;

  // useCallback: a FlatList recebe sempre a mesma função e não re-renderiza à toa.
  const renderItem: ListRenderItem<MesaItem> = useCallback(
    ({ item }) => <MesaCard item={item} tamanho={tamanhoCard} />,
    [tamanhoCard],
  );

  // Sem dados = nenhuma mesa no Redux (diferente de "pesquisa sem resultado").
  const semDados = totalMesas === 0;

  return (
    <View style={[styles.tela, { paddingTop: insets.top }]}>
      <Cabecalho titulo="Mapa de atendimento" />
      <BarraPesquisa valor={termo} onAlterar={alterarPesquisa} />

      {semDados && carregando && (
        <ActivityIndicator
          style={styles.centro}
          size="large"
          color={cores.primaria}
        />
      )}

      {semDados && !carregando && erro && (
        <View style={styles.centro}>
          <Text style={styles.mensagem}>
            Não foi possível carregar as mesas.
          </Text>
          <Pressable onPress={recarregar} style={styles.botao}>
            <Text style={styles.textoBotao}>Tentar novamente</Text>
          </Pressable>
        </View>
      )}

      {!semDados && (
        <FlatList
          data={mesas}
          keyExtractor={item => item.mesa.id}
          renderItem={renderItem}
          numColumns={COLUNAS}
          columnWrapperStyle={styles.linhaGrade}
          contentContainerStyle={[
            styles.grade,
            { paddingBottom: insets.bottom + espacos.lg },
          ]}
          refreshing={carregando} // puxar a lista para baixo recarrega da API
          onRefresh={recarregar}
          keyboardShouldPersistTaps="handled" // toque no card não é engolido pelo teclado
          keyboardDismissMode="on-drag" // rolar a lista fecha o teclado
          ListEmptyComponent={
            <Text style={styles.mensagem}>Nenhuma mesa encontrada.</Text>
          }
          // Scroll infinito: quando faltar meia tela para o fim, pede mais 20.
          onEndReached={temMais ? carregarMais : undefined}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            temMais ? (
              <ActivityIndicator style={styles.rodape} color={cores.primaria} />
            ) : undefined
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.superficie,
  },
  grade: {
    padding: espacos.lg,
    gap: espacos.sm, // espaço vertical entre as linhas
    backgroundColor: cores.fundo,
    flexGrow: 1,
  },
  rodape: {
    paddingVertical: espacos.lg,
  },
  linhaGrade: {
    gap: espacos.sm, // espaço horizontal entre os cards
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espacos.md,
    backgroundColor: cores.fundo,
  },
  mensagem: {
    textAlign: 'center',
    fontFamily: fontes.regular,
    fontSize: 14,
    color: cores.textoSecundario,
  },
  botao: {
    paddingHorizontal: espacos.lg,
    paddingVertical: espacos.sm,
    borderRadius: 6,
    backgroundColor: cores.primaria,
  },
  textoBotao: {
    fontFamily: fontes.media,
    fontSize: 14,
    color: cores.superficie,
  },
});
