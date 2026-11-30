import { View, Image, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function CavaquinhoIcone({ tamanho = 96 }: { tamanho?: number }) {
  const tamanhoImagem = Math.round(tamanho * 2);

  return (
    <View style={[estilos.container, { width: tamanho, height: tamanho, borderRadius: tamanho / 2 }]}>
      <Image
        source={require('../../assets/cavaquinho.png')}
        style={{ width: tamanhoImagem, height: tamanhoImagem }}
        resizeMode="contain"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: colors.logo,
    borderWidth: 2,
    borderColor: colors.cards,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.fundo,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
});
