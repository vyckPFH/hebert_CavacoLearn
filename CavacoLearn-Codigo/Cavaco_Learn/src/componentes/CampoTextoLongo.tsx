import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, typography } from '../theme';

type CampoTextoLongoProps = {
  rotulo: string;
  valor: string;
  aoMudar: (texto: string) => void;
  placeholder?: string;
};

export default function CampoTextoLongo({
  rotulo,
  valor,
  aoMudar,
  placeholder,
}: CampoTextoLongoProps) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        style={estilos.campo}
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        multiline
        textAlignVertical="top"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 12,
  },
  rotulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    marginBottom: 5,
  },
  campo: {
    minHeight: 110,
    width: '100%',
    backgroundColor: colors.campoInput,
    borderWidth: 1.5,
    borderColor: colors.bordaInput,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
  },
});
