import { memo, type ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { totalPessoas, valorTotal } from '../models/Mesa';
import type { MesaItem } from '../models/MesaItem';
import { cores, coresStatus, espacos, fontes } from '../theme';
import { formatarMinutos, formatarMoeda } from '../utils/formatadores';
import { Icone } from './Icone';

interface MesaCardProps {
  item: MesaItem;
  tamanho: number; // largura (e altura mínima) do card, calculada pela tela
}

/** Uma linha do card: ícone pequeno + texto cortado com "..." se não couber. */
function Linha({
  icone,
  texto,
}: {
  icone: ComponentProps<typeof Icone>['nome'];
  texto: string;
}) {
  return (
    <View style={styles.linha}>
      <Icone nome={icone} tamanho={11} />
      <Text style={styles.textoLinha} numberOfLines={1}>
        {texto}
      </Text>
    </View>
  );
}

/*
    Card de uma mesa na grade. A cor de fundo indica o status.
 */
function MesaCardBase({ item, tamanho }: MesaCardProps) {
  const { mesa, status, minutosSemPedido } = item;
  const livre = status === 'livre';

  // Uma comanda com nome: mostra o cliente. Senão: quantidade de comandas e pessoas.
  const unicoCliente =
    mesa.comandas.length === 1 ? mesa.comandas[0].cliente : null;

  return (
    <View
      style={[
        styles.card,
        {
          width: tamanho,
          minHeight: tamanho, // em telas muito estreitas o card cresce em vez de cortar o texto
          backgroundColor: coresStatus[status],
        },
      ]}
      accessibilityLabel={`Mesa ${mesa.numero}, ${status.replace('_', ' ')}`}
    >
      <Text style={styles.numero}>{mesa.numero}</Text>

      {!livre && (
        <View style={styles.detalhes}>
          {unicoCliente ? (
            <Linha icone="person-outline" texto={unicoCliente} />
          ) : (
            <View style={styles.linha}>
              <Icone nome="receipt-long" tamanho={11} />
              <Text style={styles.textoLinha}>{mesa.comandas.length}</Text>
              <Icone nome="people-outline" tamanho={11} />
              <Text style={styles.textoLinha}>{totalPessoas(mesa)}</Text>
            </View>
          )}
          <Linha
            icone="schedule"
            texto={formatarMinutos(minutosSemPedido ?? 0)}
          />
          <Linha icone="attach-money" texto={formatarMoeda(valorTotal(mesa))} />
          <Linha icone="support-agent" texto={mesa.atendente ?? '-'} />
        </View>
      )}
    </View>
  );
}

/**
    memo: o card só re-renderiza se as props mudarem. 
 */
export const MesaCard = memo(MesaCardBase);

const styles = StyleSheet.create({
  card: {
    borderRadius: 6,
    padding: espacos.sm,
  },
  numero: {
    fontFamily: fontes.seminegrito,
    fontSize: 18,
    lineHeight: 22,
    color: cores.texto,
  },
  detalhes: {
    marginTop: espacos.xs,
    gap: 1,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  textoLinha: {
    flexShrink: 1, // deixa o texto encolher e cortar com "..." em telas estreitas
    fontFamily: fontes.regular,
    fontSize: 10,
    lineHeight: 14,
    color: cores.texto,
  },
});
