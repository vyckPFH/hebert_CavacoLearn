import { Picker } from '@react-native-picker/picker';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, typography } from '../theme';

export type OpcaoSeletor = {
  valor: string;
  rotulo: string;
};

type SeletorProps = {
  rotulo: string;
  valor: string;
  aoMudar: (valor: string) => void;
  opcoes: OpcaoSeletor[];
  placeholder?: string;
  desabilitado?: boolean;
};

export default function Seletor({
  rotulo,
  valor,
  aoMudar,
  opcoes,
  placeholder = 'Selecione uma opção',
  desabilitado = false,
}: SeletorProps) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <View style={[estilos.caixa, desabilitado && estilos.desabilitado]}>
        <Picker
          selectedValue={valor}
          onValueChange={(itemValor) => aoMudar(String(itemValor))}
          enabled={!desabilitado}
          dropdownIconColor={colors.textoDestaque}
          dropdownIconRippleColor={colors.cards}
          selectionColor={colors.textoDestaque}
          itemStyle={estilos.itemIos}
          style={estilos.picker}
        >
          <Picker.Item
            label={placeholder}
            value=""
            color={colors.subTitulo}
            style={estilos.item}
          />
          {opcoes.map((opcao) => (
            <Picker.Item
              key={opcao.valor}
              label={opcao.rotulo}
              value={opcao.valor}
              color={colors.titulo}
              style={estilos.item}
            />
          ))}
        </Picker>
      </View>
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
  caixa: {
    backgroundColor: colors.campoInput,
    borderWidth: 1.5,
    borderColor: colors.bordaInput,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  picker: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    backgroundColor: colors.botoes,
  },
  item: {
    color: colors.titulo,
    backgroundColor: colors.cards,
  },
  itemIos: {
    color: colors.titulo,
    fontSize: typography.fontSize.body,
  },
  desabilitado: {
    opacity: 0.55,
  },
});
