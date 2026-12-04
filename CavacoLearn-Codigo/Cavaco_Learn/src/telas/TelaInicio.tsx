import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Cabecalho, CavaquinhoIcone } from '../componentes';
import { getUsuarioLogado } from '../services/SessaoService';
import { Usuario } from '../types';
import { colors, radius, typography } from '../theme';

export default function TelaInicio() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());

  useFocusEffect(
    useCallback(() => {
      const usuarioAtual = getUsuarioLogado();
      if (!usuarioAtual) {
        router.replace('/');
        return;
      }
      setUsuario({ ...usuarioAtual });
    }, [])
  );

  const nomeExibicao = usuario?.nome ?? '';
  const pontuacao = usuario?.pontuacao ?? 0;

  return (
    <View style={estilos.tela}>
      {/* Cabeçalho superior: CavacoLearn / Olá, {nome} ! */}
      <Cabecalho subtitulo={`Olá, ${nomeExibicao} !`} />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        {/* Painel Central Flutuante */}
        <View style={estilos.painelCentral}>
          {/* Ícone da logotipo no centro superior */}
          <View style={estilos.areaLogo}>
            <CavaquinhoIcone tamanho={96} />
          </View>

          {/* Grade 2x2 de botões: Aulas, Perfil, Músicas, Missões */}
          <View style={estilos.gradeBotoes}>
            <TouchableOpacity
              style={estilos.botaoHub}
              onPress={() => router.push('/niveis')}
              activeOpacity={0.7}
            >
              <Text style={estilos.textoBotao}>Níveis</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoHub}
              onPress={() => router.push('/perfil')}
              activeOpacity={0.7}
            >
              <Text style={estilos.textoBotao}>Perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoHub}
              onPress={() => router.push('/musicas')}
              activeOpacity={0.7}
            >
              <Text style={estilos.textoBotao}>Músicas</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoHub}
              onPress={() => router.push('/missoes')}
              activeOpacity={0.7}
            >
              <Text style={estilos.textoBotao}>Missões</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Card Inferior: Pontuação Atual */}
        <View style={estilos.cardPontuacao}>
          <Text style={estilos.rotuloPontuacao}>Pontuação Atual:</Text>
          <Text style={estilos.valorPontuacao}>{pontuacao}</Text>
        </View>

        {usuario?.tipo === 'adm' && (
          <TouchableOpacity
            style={estilos.botaoAdministrador}
            onPress={() => router.push('/painelAdm')}
            activeOpacity={0.7}
          >
            <Text style={estilos.textoBotao}>Modo administrador</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
    width: '100%',
  },

  conteudo: {
    flexGrow: 1,
    width: '100%',
    alignItems: 'center',

    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 30,

    gap: 20,
  },

  /* ================================
     PAINEL CENTRAL
     ================================ */

  painelCentral: {
    width: '82%',

    backgroundColor: colors.cards,

    borderWidth: 2,
    borderColor: colors.cards,

    borderRadius: radius.lg,

    paddingTop: 14,
    paddingBottom: 16,
    paddingHorizontal: 10,

    alignItems: 'center',
  },

  /* ================================
     LOGO
     ================================ */

  areaLogo: {
    alignItems: 'center',
    justifyContent: 'center',

    marginBottom: 18,
  },

  /* ================================
     GRADE DOS BOTÕES
     ================================ */

  gradeBotoes: {
    width: '100%',

    flexDirection: 'row',
    flexWrap: 'wrap',

    justifyContent: 'space-between',

    rowGap: 12,
  },

  /* ================================
     BOTÕES
     ================================ */

  botaoHub: {
    width: '48%',
    height: 44,

    backgroundColor: colors.botoes,

    borderWidth: 2,
    borderColor: colors.cards,

    borderRadius: radius.pill,

    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 4,
  },

  botaoAdministrador: {
    width: '82%',
    height: 44,
    backgroundColor: colors.botoes,
    borderWidth: 2,
    borderColor: colors.cards,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoBotao: {
    color: colors.titulo,

    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.button,

    textAlign: 'center',
  },

  /* ================================
     CARD DE PONTUAÇÃO
     ================================ */

  cardPontuacao: {
    width: '82%',

    backgroundColor: colors.cards,

    borderWidth: 2,
    borderColor: colors.cards,

    borderRadius: radius.lg,

    paddingVertical: 18,
    paddingHorizontal: 20,

    alignItems: 'center',
    justifyContent: 'center',
  },

  rotuloPontuacao: {
    color: colors.titulo,

    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheadingLarge,

    marginBottom: 3,

    textAlign: 'center',
  },

  valorPontuacao: {
    color: colors.textoDestaque,

    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.display,

    textAlign: 'center',
  },
});
