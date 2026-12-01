import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { ArrowBigLeft } from 'lucide-react-native';
import { colors, radius, typography } from '../theme';

type CabecalhoProps = {
  titulo?: string;
  subtitulo?: string;
  aoVoltar?: () => void;
};

export default function Cabecalho({
  titulo = 'CavacoLearn',
  subtitulo,
  aoVoltar,
}: CabecalhoProps) {
  return (
    <View style={estilos.container}>
      {aoVoltar ? (
        <TouchableOpacity onPress={aoVoltar} style={estilos.botaoVoltar} activeOpacity={0.7}>
          <ArrowBigLeft size={20} color={colors.icons} fill={colors.icons} />
        </TouchableOpacity>
      ) : null}

      <Text style={estilos.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={estilos.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: colors.botoes,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: colors.cards,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: '100%',
  },
  botaoVoltar: {
    position: 'absolute',
    left: 12,
    top: 14,
    zIndex: 10,
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: typography.fontSize.title,
    fontFamily: typography.fontFamily.primary,
    color: colors.titulo,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: typography.fontSize.caption,
    fontFamily: typography.fontFamily.primary,
    color: colors.subTitulo,
    marginTop: 2,
    textAlign: 'center',
  },
});
