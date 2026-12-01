import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Check, Star } from 'lucide-react-native';
import { Nivel } from '../types';
import { colors, radius, typography } from '../theme';

type LevelCardProps = {
  nivel: Nivel;
  concluidos: number;
  total: number;
  aoAcessar: () => void;
};

export default function LevelCard({
  nivel,
  concluidos,
  total,
  aoAcessar,
}: LevelCardProps) {
  const nivelConcluido = total > 0 && concluidos >= total;

  return (
    <TouchableOpacity
      style={estilos.cartao}
      onPress={aoAcessar}
      activeOpacity={0.8}
    >
      <View style={estilos.cabecalhoCartao}>
        <Text style={estilos.rotuloNivel}>NÍVEL {nivel.ordem}</Text>
        {nivelConcluido ? (
          <View style={estilos.statusBadge}>
            <Check size={14} color={colors.tagConcluido} />
            <Text style={estilos.statusConcluido}>CONCLUÍDO</Text>
          </View>
        ) : (
          <View style={estilos.statusBadge}>
            <Star size={14} color={colors.titulo} fill={colors.titulo} />
            <Text style={estilos.statusDisponivel}>DISPONÍVEL</Text>
          </View>
        )}
      </View>

      <Text style={estilos.titulo}>{nivel.titulo}</Text>

      {nivel.descricao ? (
        <Text style={estilos.descricao}>{nivel.descricao}</Text>
      ) : null}

      <View style={estilos.rodapeCartao}>
        <Text style={estilos.textoProgresso}>
          {concluidos} de {total} conteúdos
        </Text>
        <View style={estilos.capsulaBotao}>
          <Text style={estilos.textoAcao}>
            {nivelConcluido ? 'REVER' : 'COMEÇAR'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: colors.cards,
    borderWidth: 1.5,
    borderColor: colors.bordas,
    borderRadius: radius.lg,
    padding: 14,
    marginBottom: 12,
  },
  cabecalhoCartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  rotuloNivel: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusConcluido: {
    color: colors.tagConcluido,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  statusDisponivel: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  titulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheading,
    marginBottom: 4,
  },
  descricao: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
    lineHeight: 18,
    marginBottom: 10,
  },
  rodapeCartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.bordas,
    paddingTop: 10,
  },
  textoProgresso: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  capsulaBotao: {
    backgroundColor: colors.botoes,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.cards,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  textoAcao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
});
