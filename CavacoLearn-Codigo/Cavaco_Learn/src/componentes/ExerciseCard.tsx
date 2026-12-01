import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Check, ChevronRight, Star } from 'lucide-react-native';
import { Exercicio } from '../types';
import { colors, radius, typography } from '../theme';

type ExerciseCardProps = {
  exercicio: Exercicio;
  concluido: boolean;
  aoAcessar: () => void;
};

export default function ExerciseCard({
  exercicio,
  concluido,
  aoAcessar,
}: ExerciseCardProps) {
  return (
    <TouchableOpacity
      style={estilos.cartao}
      onPress={aoAcessar}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`Abrir exercício ${exercicio.ordem}: ${exercicio.titulo}`}
    >
      <View style={estilos.info}>
        <Text style={[estilos.titulo, concluido ? estilos.tituloConcluido : null]}>
          Exercício {exercicio.ordem}: {exercicio.titulo}
        </Text>
      </View>

      <View style={[estilos.statusBadge, concluido ? estilos.statusConcluido : null]}>
        {concluido ? (
          <Check size={14} color={colors.tagConcluido} />
        ) : (
          <Star size={14} color={colors.titulo} fill={colors.titulo} />
        )}
        <Text style={[estilos.textoStatus, concluido ? estilos.textoStatusConcluido : null]}>
          {concluido ? 'CONCLUÍDO' : 'DISPONÍVEL'}
        </Text>
      </View>
      <View style={estilos.capsulaPontos}>
        <Text style={estilos.textoPontos}>+{exercicio.pontosRecompensa}p</Text>
      </View>
      <ChevronRight size={18} color={colors.icons} />
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: colors.botoes,
    borderWidth: 1,
    borderColor: colors.bordas,
    borderRadius: radius.lg,
  },
  info: {
    flex: 1,
    flexShrink: 1,
  },
  titulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
  },
  tituloConcluido: {
    color: colors.tagConcluido,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.cards,
    borderRadius: radius.pill,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  statusConcluido: {
    borderColor: colors.tagConcluido,
    borderWidth: 1,
  },
  textoStatus: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  textoStatusConcluido: {
    color: colors.tagConcluido,
  },
  capsulaPontos: {
    backgroundColor: colors.cards,
    borderWidth: 1,
    borderColor: colors.bordas,
    borderRadius: radius.pill,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginLeft: 8,
  },
  textoPontos: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
});
