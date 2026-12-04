import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Button, Cabecalho, MusicCard } from '../componentes';
import { listarMusicas } from '../services/musicas';
import { getUsuarioLogado } from '../services/SessaoService';
import { Musica, Usuario } from '../types';
import { colors, radius, typography } from '../theme';

export default function TelaMusicas() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const usuarioAtual = getUsuarioLogado();
      if (!usuarioAtual) {
        router.replace('/');
        return;
      }
      setUsuario({ ...usuarioAtual });
      let ativo = true;
      setCarregando(true);
      setErro(false);
      setMusicas([]);
      listarMusicas()
        .then((lista) => {
          if (ativo) setMusicas(lista);
        })
        .catch((erroConsulta) => {
          console.error('Erro ao carregar músicas:', erroConsulta);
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

  const pontos = usuario?.pontuacao ?? 0;
  const nomeExibicao = usuario?.nome ?? '';

  return (
    <View style={estilos.tela}>
      <Cabecalho
        subtitulo={`Olá, ${nomeExibicao} !`}
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.painelMusicas}>
          {carregando ? (
            <View style={estilos.estado}>
              <ActivityIndicator size="large" color={colors.titulo} />
              <Text style={estilos.textoVazio}>Carregando repertório...</Text>
            </View>
          ) : erro ? (
            <View style={estilos.estado}>
              <Text style={estilos.textoVazio}>
                Não foi possível carregar as músicas. Verifique sua conexão e tente novamente.
              </Text>
              <Button
                texto="TENTAR NOVAMENTE"
                tipo="secundario"
                aoClicar={() => setRecarregar((valor) => valor + 1)}
              />
            </View>
          ) : musicas.length === 0 ? (
            <Text style={estilos.textoVazio}>Nenhuma música cadastrada no momento.</Text>
          ) : (
            musicas.map((m) => {
              const liberada =
                pontos >= (m.pontuacaoDesbloqueio ?? 0) ||
                Boolean(m.id && usuario?.musicas_desbloqueadas?.includes(m.id));
              return (
                <MusicCard
                  key={m.id}
                  musica={m}
                  desbloqueada={liberada}
                  aoAcessar={() => {
                    if (m.id) {
                      router.push('/conteudo/musica/' + m.id);
                    }
                  }}
                />
              );
            })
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
  painelMusicas: {
    backgroundColor: colors.cards,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.cards,
    padding: 20,
    width: '100%',
  },
  textoVazio: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    fontStyle: 'italic',
    paddingVertical: 12,
    textAlign: 'center',
  },
  estado: {
    alignItems: 'center',
    paddingVertical: 20,
  },
});
