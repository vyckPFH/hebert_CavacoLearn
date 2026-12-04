import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Button, Cabecalho, MissionCard } from '../componentes';
import { getUsuarioLogado, setUsuarioLogadoLocal } from '../services/SessaoService';
import { atualizarUsuario } from '../services/UsuarioService';
import { listarMissoes } from '../services/missoes';
import { Missao, Usuario } from '../types';
import { mostrarAlerta } from '../utils/alerta';
import { colors, radius, typography } from '../theme';

function obterProgressoMissao(missao: Missao, usuario: Usuario | null): number {
  let concluidos: string[];
  switch (missao.tipo) {
    case 'concluir_topico':
      concluidos = usuario?.topicos_concluidos ?? [];
      break;
    case 'concluir_exercicio':
      concluidos = usuario?.exercicios_concluidos ?? [];
      break;
    case 'desbloquear_musica':
      concluidos = usuario?.musicas_desbloqueadas ?? [];
      break;
  }
  return missao.alvoId
    ? Number(concluidos.includes(missao.alvoId))
    : concluidos.length;
}

export default function TelaMissoes() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [missoes, setMissoes] = useState<Missao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [carregandoId, setCarregandoId] = useState<string | null>(null);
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
      setMissoes([]);

      listarMissoes()
        .then((lista) => {
          if (ativo) setMissoes(lista);
        })
        .catch((erroConsulta) => {
          console.error('Erro ao carregar missões:', erroConsulta);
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

  const nomeExibicao = usuario?.nome ?? '';

  async function resgatar(missao: Missao) {
    if (!usuario?.id || !missao.id) return;
    if (usuario.missoes_concluidas?.includes(missao.id)) {
      mostrarAlerta('Atenção', 'Você já resgatou esta missão.');
      return;
    }

    setCarregandoId(missao.id);
    try {
      const novasMissoes = [...(usuario.missoes_concluidas || []), missao.id];
      const novaPontuacao = usuario.pontuacao + missao.pontosRecompensa;

      await atualizarUsuario(usuario.id, {
        missoes_concluidas: novasMissoes,
        pontuacao: novaPontuacao,
      });

      const atualizado: Usuario = {
        ...usuario,
        missoes_concluidas: novasMissoes,
        pontuacao: novaPontuacao,
      };
      setUsuario(atualizado);
      setUsuarioLogadoLocal(atualizado);

      mostrarAlerta('Parabéns!', `Você resgatou +${missao.pontosRecompensa} pontos!`);
    } catch (erro) {
      console.error('Erro ao resgatar missão:', erro);
      mostrarAlerta('Erro', 'Não foi possível resgatar seus pontos.');
    } finally {
      setCarregandoId(null);
    }
  }

  return (
    <View style={estilos.tela}>
      <Cabecalho
        subtitulo={`Olá, ${nomeExibicao} !`}
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.painelMissoes}>
          <Text style={estilos.tituloSecao}>Missões</Text>

          {carregando ? (
            <View style={estilos.estado}>
              <ActivityIndicator size="large" color={colors.titulo} />
              <Text style={estilos.textoEstado}>Carregando missões...</Text>
            </View>
          ) : erro ? (
            <View style={estilos.estado}>
              <Text style={estilos.textoEstado}>
                Não foi possível carregar as missões. Verifique sua conexão e tente novamente.
              </Text>
              <Button
                texto="TENTAR NOVAMENTE"
                tipo="secundario"
                aoClicar={() => setRecarregar((valor) => valor + 1)}
              />
            </View>
          ) : missoes.length === 0 ? (
            <Text style={estilos.textoEstado}>Nenhuma missão cadastrada no momento.</Text>
          ) : (
            missoes.map((missao) => {
              const progresso = obterProgressoMissao(missao, usuario);
              const pronta = progresso >= missao.meta;
              const resgatada = Boolean(
                missao.id && usuario?.missoes_concluidas?.includes(missao.id)
              );

              return (
                <MissionCard
                  key={missao.id ?? missao.titulo}
                  missao={missao}
                  concluida={pronta}
                  resgatada={resgatada}
                  aoResgatar={() => void resgatar(missao)}
                  carregandoResgate={carregandoId === missao.id}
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
  painelMissoes: {
    backgroundColor: colors.cards,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.bordas,
    padding: 20,
    width: '100%',
  },
  tituloSecao: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheading,
    marginBottom: 14,
  },
  estado: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  textoEstado: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    textAlign: 'center',
    paddingVertical: 12,
  },
});
