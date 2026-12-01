import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Button, Cabecalho, NivelCard } from '../componentes';
import { getUsuarioLogado } from '../services/SessaoService';
import { listarNiveis } from '../services/niveis';
import { Nivel } from '../types';
import { colors, typography } from '../theme';

export default function TelaNiveis() {
  const [niveis, setNiveis] = useState<Nivel[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);

  useFocusEffect(
    useCallback(() => {
      if (!getUsuarioLogado()) {
        router.replace('/');
        return;
      }

      let ativo = true;
      setCarregando(true);
      setErro(false);
      setNiveis([]);

      listarNiveis()
        .then((lista) => {
          if (ativo) setNiveis(lista);
        })
        .catch((erroConsulta) => {
          console.error('Erro ao carregar níveis:', erroConsulta);
          if (ativo) setErro(true);
        })
        .finally(() => {
          if (ativo) setCarregando(false);
        });

      return () => {
        ativo = false;
      };
    }, [recarregar])
  );

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo="Níveis"
        subtitulo="Escolha um nível para estudar"
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.painel}>
          {carregando ? (
            <View style={estilos.estado}>
              <ActivityIndicator size="large" color={colors.titulo} />
              <Text style={estilos.textoEstado}>Carregando níveis...</Text>
            </View>
          ) : erro ? (
            <View style={estilos.estado}>
              <Text style={estilos.textoEstado}>
                Não foi possível carregar os níveis. Verifique sua conexão e tente novamente.
              </Text>
              <Button
                texto="TENTAR NOVAMENTE"
                tipo="secundario"
                aoClicar={() => setRecarregar((valor) => valor + 1)}
              />
            </View>
          ) : niveis.length === 0 ? (
            <Text style={estilos.textoEstado}>Nenhum nível cadastrado no momento.</Text>
          ) : (
            niveis.map((nivel) =>
              nivel.id ? (
                <NivelCard
                  key={nivel.id}
                  nivel={nivel}
                  aoAcessar={() => router.push(`/nivel/${nivel.id}`)}
                />
              ) : null
            )
          )}
        </View>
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
    padding: 16,
    paddingTop: 20,
    paddingBottom: 30,
    width: '100%',
  },
  painel: {
    padding: 0,
    width: '100%',
  },
  estado: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  textoEstado: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    textAlign: 'center',
    paddingVertical: 12,
  },
});
