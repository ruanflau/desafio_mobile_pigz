import { memo, type ComponentProps } from 'react';
import { MaterialIcons } from '@react-native-vector-icons/material-icons/static';
import { cores } from '../theme';

type NomeIcone = ComponentProps<typeof MaterialIcons>['name'];

interface IconeProps {
  nome: NomeIcone;
  tamanho?: number;
  cor?: string;
}

/*
    Ícone global do app. Centraliza a biblioteca de ícones e os valores padrão
 */
function IconeBase({ nome, tamanho = 16, cor = cores.texto }: IconeProps) {
  return <MaterialIcons name={nome} size={tamanho} color={cor} />;
}

export const Icone = memo(IconeBase);
