import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Cabecalho, MusicCard } from '../componentes';
import { listarMusicas } from '../services/musicas';
import { getUsuarioLogado } from '../services/SessaoService';
import { Musica, Usuario } from '../types';
import { colors, radius, typography } from '../theme';

export default function TelaMusicas() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [carregando, setCarregando] = useState(true);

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
      listarMusicas()
        .then((lista) => {
          if (ativo) setMusicas(lista);
        })
        .catch(console.error)
        .finally(() => {
          if (ativo) setCarregando(false);
        });

      return () => {
        ativo = false;
      };
    }, [])
  );

  const pontos = usuario?.pontuacao || 0;
  const nomeExibicao = usuario?.nome || 'Nick';

  return (
    <View style={estilos.tela}>
      <Cabecalho
        subtitulo={`Olá, ${nomeExibicao} !`}
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        {/* Painel Flutuante de Músicas conforme imagem 1 (#3D4933) */}
        <View style={estilos.painelMusicas}>
          {carregando ? (
            <Text style={estilos.textoVazio}>Carregando repertório...</Text>
          ) : musicas.length === 0 ? (
            <Text style={estilos.textoVazio}>Nenhuma música cadastrada no momento.</Text>
          ) : (
            musicas.map((m) => {
              const liberada =
                pontos >= (m.pontuacaoDesbloqueio || 0) ||
                Boolean(m.id && usuario?.musicas_desbloqueadas?.includes(m.id));
              return (
                <MusicCard
                  key={m.id}
                  musica={m}
                  desbloqueada={liberada}
                  pontosUsuario={pontos}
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
    minHeight: 340,
  },
  textoVazio: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    fontStyle: 'italic',
    paddingVertical: 12,
    textAlign: 'center',
  },
});
