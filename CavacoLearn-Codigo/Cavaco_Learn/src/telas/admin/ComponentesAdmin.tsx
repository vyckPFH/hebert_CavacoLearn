import { ReactNode } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Cabecalho } from '../../componentes';
import { Usuario } from '../../types';
import { colors, radius, typography } from '../../theme';

type PaginaAdminProps = {
  titulo: string;
  usuario: Usuario | null;
  children: ReactNode;
};

export function PaginaAdmin({ titulo, usuario, children }: PaginaAdminProps) {
  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo={titulo}
        subtitulo={`Olá, ${usuario?.nome ?? ''} !`}
        aoVoltar={() => router.back()}
      />
      <View style={estilos.conteudo}>
        <View style={estilos.painel}>{children}</View>
      </View>
    </View>
  );
}

type RegistroAdminProps = {
  titulo: string;
  descricao?: string;
  aoEditar: () => void;
  aoRemover?: () => void;
};

export function RegistroAdmin({ titulo, descricao, aoEditar, aoRemover }: RegistroAdminProps) {
  return (
    <View style={estilos.registro}>
      <Text style={estilos.tituloRegistro}>{titulo}</Text>
      {descricao ? <Text style={estilos.descricaoRegistro}>{descricao}</Text> : null}
      <View style={estilos.acoes}>
        <Button texto="Editar" tipo="secundario" aoClicar={aoEditar} />
        {aoRemover ? <Button texto="Remover" tipo="perigo" aoClicar={aoRemover} /> : null}
      </View>
    </View>
  );
}

export function confirmarRemocao(
  nome: string,
  remover: () => Promise<void>,
  aoConcluir: () => void
) {
  Alert.alert('Remover item', `Deseja remover "${nome}"?`, [
    { text: 'Cancelar', style: 'cancel' },
    {
      text: 'Remover',
      style: 'destructive',
      onPress: () => {
        void remover()
          .then(aoConcluir)
          .catch((erro: unknown) => {
            Alert.alert(
              'Erro',
              erro instanceof Error ? erro.message : 'Não foi possível remover o item.'
            );
          });
      },
    },
  ]);
}

export const estilosAdmin = StyleSheet.create({
  tituloSecao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheadingLarge,
    marginBottom: 10,
  },
  textoEstado: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    textAlign: 'center',
    paddingVertical: 12,
  },
  rotulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    marginBottom: 5,
  },
  opcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 12,
  },
  opcao: {
    backgroundColor: colors.campoInput,
    borderWidth: 1,
    borderColor: colors.bordaInput,
    borderRadius: radius.pill,
    paddingVertical: 8,
    paddingHorizontal: 11,
  },
  opcaoAtiva: {
    backgroundColor: colors.botoes,
    borderColor: colors.titulo,
  },
  textoOpcao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
});

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    width: '100%',
  },
  conteudo: {
    flex: 1,
    padding: 16,
    paddingTop: 20,
    paddingBottom: 30,
  },
  painel: {
    flex: 1,
    width: '100%',
  },
  registro: {
    width: '100%',
    backgroundColor: colors.cards,
    borderWidth: 1,
    borderColor: colors.bordaInput,
    borderRadius: radius.md,
    padding: 12,
    marginTop: 12,
  },
  tituloRegistro: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
  },
  descricaoRegistro: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    marginTop: 4,
  },
  acoes: {
    flexDirection: 'row',
    gap: 8,
  },
});
