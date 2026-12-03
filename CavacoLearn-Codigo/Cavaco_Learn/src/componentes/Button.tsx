import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors, radius, typography } from '../theme';

type ButtonProps = {
  texto: string;
  aoClicar: () => void;
  tipo?: 'principal' | 'secundario' | 'perigo';
  desabilitado?: boolean;
};

export default function Button({
  texto,
  aoClicar,
  tipo = 'principal',
  desabilitado = false,
}: ButtonProps) {
  let estiloBotao = estilos.botaoPrincipal;
  let estiloTexto = estilos.textoPrincipal;

  if (tipo === 'secundario') {
    estiloBotao = estilos.botaoSecundario;
    estiloTexto = estilos.textoSecundario;
  } else if (tipo === 'perigo') {
    estiloBotao = estilos.botaoPerigo;
    estiloTexto = estilos.textoPerigo;
  }

  return (
    <TouchableOpacity
      style={[estiloBotao, desabilitado && estilos.desabilitado]}
      onPress={aoClicar}
      disabled={desabilitado}
      activeOpacity={0.7}
    >
      <Text style={estiloTexto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botaoPrincipal: {
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.xl,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  textoPrincipal: {
    color: colors.titulo,
    fontSize: typography.fontSize.button,
    fontFamily: typography.fontFamily.primary,
  },
  botaoSecundario: {
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.xl,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  textoSecundario: {
    color: colors.titulo,
    fontSize: typography.fontSize.button,
    fontFamily: typography.fontFamily.primary,
  },
  botaoPerigo: {
    backgroundColor: colors.logout,
    borderWidth: 1.5,
    borderColor: colors.logoutBordas,
    borderRadius: radius.xl,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  textoPerigo: {
    color: colors.logoutTexto,
    fontSize: typography.fontSize.button,
    fontFamily: typography.fontFamily.primary,
  },
  desabilitado: {
    opacity: 0.5,
  },
});
