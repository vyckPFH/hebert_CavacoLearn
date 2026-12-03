import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Topico } from '../types';
import { colors, typography } from '../theme';

type TopicCardProps = {
  topico: Topico;
  concluido: boolean;
  aoAcessar: () => void;
};

export default function TopicCard({
  topico,
  concluido,
  aoAcessar,
}: TopicCardProps) {
  const ordem = topico.ordem || 1;

  return (
    <TouchableOpacity
      style={estilos.linha}
      onPress={aoAcessar}
      activeOpacity={0.7}
    >
      <Text style={[estilos.titulo, concluido ? estilos.tituloConcluido : null]}>
        Tópico {ordem}: {topico.titulo}
      </Text>
      {concluido ? (
        <Text style={estilos.marcadorConcluido}>✓</Text>
      ) : null}
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordas,
  },
  titulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
    flex: 1,
  },
  tituloConcluido: {
    color: colors.tagConcluido,
  },
  marcadorConcluido: {
    color: colors.tagConcluido,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    marginLeft: 8,
  },
});
