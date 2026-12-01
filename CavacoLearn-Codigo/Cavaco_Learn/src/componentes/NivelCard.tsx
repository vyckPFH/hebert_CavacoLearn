import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Check, ChevronRight, Star } from 'lucide-react-native';
import { Nivel } from '../types';
import { colors, radius, typography } from '../theme';

type NivelCardProps = {
  nivel: Nivel;
  concluidos?: number;
  total?: number;
  aoAcessar: () => void;
};

export default function NivelCard({
  nivel,
  concluidos = 0,
  total,
  aoAcessar,
}: NivelCardProps) {
  const totalConteudos = total ?? 0;
  const temProgresso = totalConteudos > 0;
  const nivelConcluido = temProgresso && concluidos >= totalConteudos;

  return (
    <TouchableOpacity
      style={estilos.cartao}
      onPress={aoAcessar}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={`Abrir nível ${nivel.ordem}: ${nivel.titulo}`}
    >
      <View style={estilos.cabecalhoCartao}>
        <Text style={estilos.rotuloNivel}>NÍVEL {nivel.ordem}</Text>
        <View style={[estilos.statusBadge, nivelConcluido ? estilos.statusConcluido : null]}>
          {nivelConcluido ? (
            <Check size={14} color={colors.tagConcluido} />
          ) : (
            <Star size={14} color={colors.titulo} fill={colors.titulo} />
          )}
          <Text
            style={[
              estilos.textoStatus,
              nivelConcluido ? estilos.textoStatusConcluido : null,
            ]}
          >
            {nivelConcluido ? 'CONCLUÍDO' : 'DISPONÍVEL'}
          </Text>
        </View>
      </View>

      <Text style={estilos.titulo}>{nivel.titulo}</Text>

      {nivel.descricao ? (
        <Text style={estilos.descricao}>{nivel.descricao}</Text>
      ) : null}

      <View style={estilos.rodapeCartao}>
        <Text style={estilos.textoProgresso}>
          {temProgresso
            ? `${concluidos} de ${totalConteudos} conteúdos`
            : 'Toque para ver os conteúdos'}
        </Text>
        <View style={estilos.capsulaBotao}>
          <Text style={estilos.textoAcao}>
            {nivelConcluido ? 'REVER' : 'ACESSAR'}
          </Text>
          <ChevronRight size={16} color={colors.titulo} />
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
    backgroundColor: colors.botoes,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.botoes,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.bordas,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  textoAcao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
});
