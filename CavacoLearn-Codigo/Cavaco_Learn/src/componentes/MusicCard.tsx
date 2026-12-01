import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { ChevronRight, Star } from 'lucide-react-native';
import { Musica } from '../types';
import { colors, radius, typography } from '../theme';

type MusicCardProps = {
  musica: Musica;
  desbloqueada: boolean;
  aoAcessar: () => void;
};

export default function MusicCard({
  musica,
  desbloqueada,
  aoAcessar,
}: MusicCardProps) {
  return (
    <TouchableOpacity
      style={estilos.cartao}
      onPress={desbloqueada ? aoAcessar : undefined}
      disabled={!desbloqueada}
      activeOpacity={desbloqueada ? 0.7 : 1}
      accessibilityRole={desbloqueada ? 'button' : undefined}
      accessibilityLabel={
        desbloqueada
          ? `Tocar ${musica.titulo}, de ${musica.artista}`
          : `${musica.titulo}, bloqueada até ${musica.pontuacaoDesbloqueio} pontos`
      }
    >
      <View style={estilos.info}>
        <Text style={estilos.titulo}>{musica.titulo}</Text>
        <Text style={estilos.artista}>• {musica.artista}</Text>
      </View>

      <View style={estilos.estado}>
        {desbloqueada ? (
          <View style={estilos.statusBadge}>
            <Star size={14} color={colors.titulo} fill={colors.titulo} />
            <Text style={estilos.textoDisponivel}>DISPONÍVEL</Text>
          </View>
        ) : (
          <>
            <Text style={estilos.textoBloqueada}>BLOQUEADA</Text>
            <View style={estilos.capsulaPontos}>
              <Text style={estilos.textoPontos}>{musica.pontuacaoDesbloqueio}p</Text>
            </View>
          </>
        )}
        {desbloqueada ? (
          <View style={estilos.acaoLiberada}>
            <View style={estilos.capsulaLiberada}>
              <Text style={estilos.textoLiberada}>TOCAR</Text>
            </View>
            <ChevronRight size={18} color={colors.icons} />
          </View>
        ) : null}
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
    backgroundColor: colors.cards,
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
    fontSize: typography.fontSize.bodyLarge,
    marginBottom: 2,
  },
  artista: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
  estado: {
    alignItems: 'flex-end',
    gap: 6,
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
  textoDisponivel: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  textoBloqueada: {
    color: colors.tagConcluido,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  capsulaPontos: {
    backgroundColor: colors.botoes,
    borderWidth: 1,
    borderColor: colors.bordas,
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoPontos: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
  capsulaLiberada: {
    backgroundColor: colors.botoes,
    borderWidth: 1,
    borderColor: colors.bordas,
    borderRadius: radius.xl,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoLiberada: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
  acaoLiberada: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
