import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Musica } from '../types';
import { colors, radius, typography } from '../theme';

type MusicCardProps = {
  musica: Musica;
  desbloqueada: boolean;
  pontosUsuario: number;
  aoAcessar: () => void;
};

export default function MusicCard({
  musica,
  desbloqueada,
  pontosUsuario,
  aoAcessar,
}: MusicCardProps) {
  return (
    <TouchableOpacity
      style={estilos.linha}
      onPress={desbloqueada ? aoAcessar : undefined}
      activeOpacity={desbloqueada ? 0.7 : 1}
    >
      <View style={estilos.info}>
        <Text style={estilos.titulo}>{musica.titulo}</Text>
        <Text style={estilos.artista}>• {musica.artista}</Text>
      </View>

      {desbloqueada ? (
        <View style={estilos.capsulaLiberada}>
          <Text style={estilos.textoLiberada}>Tocar</Text>
        </View>
      ) : (
        <View style={estilos.capsulaPontos}>
          <Text style={estilos.textoPontos}>{musica.pontuacaoDesbloqueio || 0}p</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.bordas,
  },
  info: {
    flex: 1,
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
  capsulaPontos: {
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.lg,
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
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.lg,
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
});
