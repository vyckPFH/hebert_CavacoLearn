import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, typography } from '../theme';

type InputProps = {
  rotulo: string;
  valor: string;
  aoMudar: (texto: string) => void;
  placeholder?: string;
  seguro?: boolean;
  tecladoEmail?: boolean;
  erro?: string;
};

export default function Input({
  rotulo,
  valor,
  aoMudar,
  placeholder,
  seguro = false,
  tecladoEmail = false,
  erro,
}: InputProps) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.rotulo}>{rotulo}:</Text>
      <TextInput
        style={[estilos.entrada, erro ? estilos.entradaComErro : null]}
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        secureTextEntry={seguro}
        keyboardType={tecladoEmail ? 'email-address' : 'default'}
        autoCapitalize="none"
      />
      {erro ? <Text style={estilos.textoErro}>{erro}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    marginBottom: 12,
    width: '100%',
  },
  rotulo: {
    fontSize: typography.fontSize.bodySmall,
    fontFamily: typography.fontFamily.primary,
    color: colors.titulo,
    marginBottom: 4,
  },
  entrada: {
    backgroundColor: colors.campoInput,
    borderWidth: 1.5,
    borderColor: colors.bordaInput,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: typography.fontSize.bodySmall,
    fontFamily: typography.fontFamily.primary,
    color: colors.titulo,
  },
  entradaComErro: {
    borderColor: colors.logoutBordas,
  },
  textoErro: {
    fontSize: typography.fontSize.small,
    fontFamily: typography.fontFamily.primary,
    color: colors.logoutTexto,
    marginTop: 4,
  },
});
