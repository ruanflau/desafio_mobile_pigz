import { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { cores, espacos, fontes } from '../theme';
import { Icone } from './Icone';

interface BarraPesquisaProps {
  valor: string;
  onAlterar: (texto: string) => void;
  placeholder?: string;
}

//  Campo de busca com lupa laranja e botão de limpar (aparece só com texto)
function BarraPesquisaBase({
  valor,
  onAlterar,
  placeholder = 'Cliente, mesa ou atendente',
}: BarraPesquisaProps) {
  return (
    <View style={styles.container}>
      <View style={styles.campo}>
        <Icone nome="search" tamanho={20} cor={cores.primaria} />
        <TextInput
          style={styles.input}
          value={valor}
          onChangeText={onAlterar}
          placeholder={placeholder}
          placeholderTextColor={cores.textoSecundario}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          accessibilityLabel="Pesquisar mesas"
        />
        {valor.length > 0 && (
          <Pressable
            onPress={() => onAlterar('')}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Limpar pesquisa"
          >
            <Icone nome="close" tamanho={18} cor={cores.textoSecundario} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

export const BarraPesquisa = memo(BarraPesquisaBase);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: espacos.lg,
    paddingBottom: espacos.md,
    backgroundColor: cores.superficie,
  },
  campo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacos.sm,
    paddingHorizontal: espacos.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  input: {
    flex: 1,
    paddingVertical: espacos.sm,
    fontFamily: fontes.regular,
    fontSize: 13,
    color: cores.texto,
  },
});
