import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Cabecalho, ContentRenderer, Button } from '../componentes';
import { getUsuarioLogado, setUsuarioLogadoLocal } from '../services/SessaoService';
import { atualizarUsuario, concluirExercicio } from '../services/UsuarioService';
import { buscarTopico } from '../services/topicos';
import { buscarExercicio } from '../services/exercicios';
import { buscarMusica } from '../services/musicas';
import { Topico, Exercicio, Musica, Usuario } from '../types';
import { mostrarAlerta } from '../utils/alerta';
import { colors, radius, typography } from '../theme';

type ItemExibicao = {
  id: string;
  titulo: string;
  pontosRecompensa?: number;
  blocos: Topico['blocos'];
  conteudo?: string;
};

export default function TelaConteudo() {
  const { tipo, id } = useLocalSearchParams<{ tipo: string; id: string }>();
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [item, setItem] = useState<ItemExibicao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const tipoNormalizado = tipo === 'exercicio' ? 'exercicio' : tipo === 'musica' ? 'musica' : 'topico';

  useFocusEffect(
    useCallback(() => {
      const usuarioAtual = getUsuarioLogado();
      if (!usuarioAtual) {
        router.replace('/');
        return;
      }
      const usuarioSeguro = usuarioAtual;
      setUsuario({ ...usuarioSeguro });

      if (!id) {
        setCarregando(false);
        return;
      }

      let ativo = true;
      async function carregarConteudo() {
        setCarregando(true);
        try {
          if (tipoNormalizado === 'topico') {
            const topico = await buscarTopico(id);
            if (ativo && topico) {
              setItem({
                id: topico.id || id,
                titulo: topico.titulo,
                blocos: topico.blocos,
              });
            }
          } else if (tipoNormalizado === 'exercicio') {
            const exercicio = await buscarExercicio(id);
            if (ativo && exercicio) {
              setItem({
                id: exercicio.id || id,
                titulo: exercicio.titulo,
                pontosRecompensa: exercicio.pontosRecompensa,
                blocos: exercicio.blocos,
              });
            }
          } else {
            const musica: Musica | null = await buscarMusica(id);
            if (ativo && musica) {
              // RN015: Controle de Acesso às Músicas
              const pontos = usuarioSeguro.pontuacao || 0;
              const desbloqueada =
                pontos >= (musica.pontuacaoDesbloqueio ?? 0) ||
                Boolean(musica.id && usuarioSeguro.musicas_desbloqueadas?.includes(musica.id));
              if (!desbloqueada) {
                mostrarAlerta('Música bloqueada', 'Acumule mais pontos nas missões para desbloquear esta música.');
                router.back();
                return;
              }
              setItem({
                id: musica.id || id,
                titulo: `${musica.titulo} (${musica.artista})`,
                blocos:
                  musica.blocos && musica.blocos.length > 0
                    ? musica.blocos
                    : [],
              });
            }
          }
        } catch (erro) {
          console.error('Erro ao carregar conteúdo:', erro);
        } finally {
          if (ativo) setCarregando(false);
        }
      }

      carregarConteudo();
      return () => {
        ativo = false;
      };
    }, [tipoNormalizado, id])
  );

  const itemId = item?.id || id || '';
  const jaConcluido =
    tipoNormalizado === 'topico'
      ? Boolean(usuario?.topicos_concluidos?.includes(itemId))
      : tipoNormalizado === 'exercicio'
      ? Boolean(usuario?.exercicios_concluidos?.includes(itemId))
      : false;

  async function handleConcluir() {
    if (!usuario || !usuario.id || !item) {
      mostrarAlerta('Atenção', 'Você precisa estar logado.');
      return;
    }

    if (jaConcluido && tipoNormalizado !== 'exercicio') {
      router.back();
      return;
    }

    setSalvando(true);
    try {
      if (tipoNormalizado === 'topico') {
        const topicosConcluidos = [...(usuario.topicos_concluidos || []), itemId];
        await atualizarUsuario(usuario.id, { topicos_concluidos: topicosConcluidos });
        const atualizado = { ...usuario, topicos_concluidos: topicosConcluidos };
        setUsuario(atualizado);
        setUsuarioLogadoLocal(atualizado);
      } else if (tipoNormalizado === 'exercicio') {
        if (
          typeof item.pontosRecompensa !== 'number' ||
          !Number.isInteger(item.pontosRecompensa) ||
          item.pontosRecompensa < 0
        ) {
          mostrarAlerta('Pontuação indisponível', 'Este exercício não possui uma pontuação válida configurada.');
          return;
        }

        const resultado = await concluirExercicio(
          usuario.id,
          itemId,
          item.pontosRecompensa
        );
        const atualizado = {
          ...usuario,
          exercicios_concluidos: [...new Set([...(usuario.exercicios_concluidos || []), itemId])],
          pontuacao: resultado.pontuacao,
        };
        setUsuario(atualizado);
        setUsuarioLogadoLocal(atualizado);

        if (resultado.jaConcluido) {
          mostrarAlerta('Exercício já concluído', 'A pontuação deste exercício já foi contabilizada.');
          router.back();
          return;
        }

        mostrarAlerta(
          'Parabéns!',
          `Você concluiu: ${item.titulo} e ganhou +${item.pontosRecompensa} pontos!`
        );
        router.back();
        return;
      }

      mostrarAlerta('Parabéns!', `Você concluiu: ${item.titulo}!`);
      router.back();
    } catch (erro) {
      mostrarAlerta('Erro', 'Não foi possível salvar seu progresso.');
    } finally {
      setSalvando(false);
    }
  }

  const subtituloCabecalho =
    tipoNormalizado === 'exercicio'
      ? 'EXERCÍCIO PRÁTICO'
      : tipoNormalizado === 'musica'
      ? 'CIFRA E REPERTÓRIO'
      : 'AULA DIDÁTICA';

  const blocos =
    item?.blocos && item.blocos.length > 0
      ? item.blocos
      : item?.conteudo
      ? [{ ordem: 1, tipo: 'texto' as const, configuracao: { texto: item.conteudo } }]
      : [];

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo={item ? item.titulo.toUpperCase() : 'CARREGANDO...'}
        subtitulo={subtituloCabecalho}
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        {carregando ? (
          <View style={estilos.cartaoConteudo}>
            <ActivityIndicator size="small" color={colors.titulo} />
            <Text style={estilos.textoCarregando}>Carregando conteúdo...</Text>
          </View>
        ) : !item ? (
          <View style={estilos.cartaoConteudo}>
            <Text style={estilos.textoCarregando}>Conteúdo não encontrado.</Text>
            <Button texto="VOLTAR" aoClicar={() => router.back()} tipo="secundario" />
          </View>
        ) : (
          <>
            {tipoNormalizado === 'exercicio' &&
            typeof item.pontosRecompensa === 'number' ? (
              <View style={estilos.bannerExercicio}>
                <Text style={estilos.textoRecompensa}>
                  ⭐ AO CONCLUIR: +{item.pontosRecompensa} PONTOS
                </Text>
              </View>
            ) : null}

            {/* Renderizador de blocos de texto/áudio/cifra */}
            <View style={estilos.cartaoConteudo}>
              <ContentRenderer blocos={blocos} />
            </View>

            {/* Botão de ação */}
            <View style={estilos.areaAcao}>
              {tipoNormalizado === 'musica' ? (
                <Button texto="VOLTAR AO REPERTÓRIO" aoClicar={() => router.back()} tipo="secundario" />
              ) : jaConcluido ? (
                <View style={estilos.avisoConcluido}>
                  <Text style={estilos.textoConcluido}>✓ CONTEÚDO CONCLUÍDO EM SUA CONTA!</Text>
                  <Button texto="VOLTAR AO NÍVEL" aoClicar={() => router.back()} tipo="secundario" />
                </View>
              ) : (
                <Button
                  texto={salvando ? 'REGISTRANDO...' : 'CONCLUIR CONTEÚDO'}
                  aoClicar={handleConcluir}
                  desabilitado={salvando}
                />
              )}
            </View>
          </>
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
    padding: 16,
    paddingTop: 20,
    paddingBottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  bannerExercicio: {
    backgroundColor: colors.cards,
    borderWidth: 2,
    borderColor: colors.cards,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  textoRecompensa: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
    textAlign: 'center',
  },
  cartaoConteudo: {
    backgroundColor: colors.cards,
    borderWidth: 2,
    borderColor: colors.cards,
    borderRadius: radius.lg,
    padding: 20,
    marginBottom: 20,
    width: '100%',
  },
  textoCarregando: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    textAlign: 'center',
    marginTop: 10,
  },
  areaAcao: {
    marginTop: 10,
    width: '100%',
  },
  avisoConcluido: {
    alignItems: 'center',
    gap: 12,
    width: '100%',
  },
  textoConcluido: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodyLarge,
    marginBottom: 6,
    textAlign: 'center',
  },
});
