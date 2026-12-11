import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cores, espacos, fontes } from '../theme';
import { Icone } from './Icone';

interface CabecalhoProps {
  titulo: string;
  onVoltar?: () => void; // opcional: sem função, a seta aparece mas não faz nada
}

/*
    Cabeçalho padrão das telas: seta de voltar laranja + título.
 */
function CabecalhoBase({ titulo, onVoltar }: CabecalhoProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onVoltar}
        hitSlop={12} // aumenta a área de toque sem aumentar o ícone
        accessibilityRole="button"
        accessibilityLabel="Voltar"
      >
        <Icone nome="arrow-back" tamanho={22} cor={cores.primaria} />
      </Pressable>
      <Text style={styles.titulo} numberOfLines={1}>
        {titulo}
      </Text>
    </View>
  );
}

export const Cabecalho = memo(CabecalhoBase);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espacos.md,
    paddingHorizontal: espacos.lg,
    paddingVertical: espacos.md,
    backgroundColor: cores.superficie,
  },
  titulo: {
    flex: 1,
    fontFamily: fontes.media,
    fontSize: 16,
    color: cores.texto,
  },
});
