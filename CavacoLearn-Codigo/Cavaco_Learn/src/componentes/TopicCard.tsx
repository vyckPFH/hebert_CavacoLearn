import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Check, ChevronRight, Star } from 'lucide-react-native';
import { Topico } from '../types';
import { colors, radius, typography } from '../theme';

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
  return (
    <TouchableOpacity
      style={estilos.cartao}
      onPress={aoAcessar}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`Abrir tópico ${topico.ordem}: ${topico.titulo}`}
    >
      <View style={estilos.info}>
        <Text style={[estilos.titulo, concluido ? estilos.tituloConcluido : null]}>
          Tópico {topico.ordem}: {topico.titulo}
        </Text>
      </View>
      <View style={estilos.indicadores}>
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
        <ChevronRight size={18} color={colors.icons} />
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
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
  indicadores: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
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
  titulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
  },
  tituloConcluido: {
    color: colors.tagConcluido,
  },
});
