import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Star, Check } from 'lucide-react-native';
import { Missao } from '../types';
import { colors, radius, typography } from '../theme';

type MissionCardProps = {
  missao: Missao;
  progressoAtual: number;
  totalNecessario: number;
  concluida: boolean;
  resgatada: boolean;
  aoResgatar: () => void;
  carregandoResgate?: boolean;
};

export default function MissionCard({
  missao,
  progressoAtual,
  totalNecessario,
  concluida,
  resgatada,
  aoResgatar,
  carregandoResgate = false,
}: MissionCardProps) {
  return (
    <View style={estilos.linha}>
      <View style={estilos.info}>
        <View style={estilos.cabecalhoItem}>
          {resgatada ? (
            <Check size={16} color={colors.tagConcluido} />
          ) : (
            <Star size={16} color={colors.titulo} />
          )}
          <Text style={[estilos.titulo, resgatada ? estilos.tituloTachado : null]}>
            {missao.titulo}
          </Text>
        </View>
        <Text style={[estilos.descricao, resgatada ? estilos.descricaoTachada : null]}>
          {missao.descricao}
        </Text>
      </View>

      {concluida && !resgatada ? (
        <TouchableOpacity
          style={estilos.botaoResgatar}
          onPress={aoResgatar}
          disabled={carregandoResgate}
          activeOpacity={0.7}
        >
          <Text style={estilos.textoBotaoResgatar}>
            {carregandoResgate ? '...' : `+${missao.pontosRecompensa}p`}
          </Text>
        </TouchableOpacity>
      ) : resgatada ? (
        <View style={estilos.capsulaConcluido}>
          <Text style={estilos.textoConcluido}>Concluído</Text>
        </View>
      ) : (
        <View style={estilos.capsulaPontos}>
          <Text style={estilos.textoPontos}>+{missao.pontosRecompensa}p</Text>
        </View>
      )}
    </View>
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
    paddingRight: 10,
  },
  cabecalhoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  titulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
  },
  tituloTachado: {
    color: colors.tagConcluido,
    textDecorationLine: 'line-through',
  },
  descricao: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
    marginTop: 2,
  },
  descricaoTachada: {
    color: colors.tagConcluido,
    textDecorationLine: 'line-through',
  },
  botaoResgatar: {
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.lg,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotaoResgatar: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
  capsulaPontos: {
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.lg,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoPontos: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
  capsulaConcluido: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  textoConcluido: {
    color: colors.tagConcluido,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
  },
});
