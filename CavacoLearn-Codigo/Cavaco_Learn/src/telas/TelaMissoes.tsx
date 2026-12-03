import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Cabecalho, MissionCard } from '../componentes';
import { getUsuarioLogado, setUsuarioLogadoLocal } from '../services/SessaoService';
import { atualizarUsuario } from '../services/UsuarioService';
import { Missao, Usuario } from '../types';
import { mostrarAlerta } from '../utils/alerta';
import { colors, radius, typography } from '../theme';

export default function TelaMissoes() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [carregandoId, setCarregandoId] = useState<string | null>(null);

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

  const nomeExibicao = usuario?.nome || 'Nick';

  const missoes: (Missao & { meta: number })[] = [
    {
      id: 'm1',
      titulo: 'Primeiros Acordes',
      descricao: 'Conclua suas primeiras 2 aulas teóricas de cavaco.',
      pontosRecompensa: 25,
      tipo: 'concluir_topico',
      meta: 2,
    },
    {
      id: 'm2',
      titulo: 'Dedicação Prática',
      descricao: 'Realize 2 exercícios avaliativos práticos.',
      pontosRecompensa: 30,
      tipo: 'concluir_exercicio',
      meta: 2,
    },
  ];

  async function resgatar(m: Missao) {
    if (!usuario || !usuario.id || !m.id) return;
    if (usuario.missoes_concluidas?.includes(m.id)) {
      mostrarAlerta('Atenção', 'Você já resgatou esta missão.');
      return;
    }

    setCarregandoId(m.id);
    try {
      const novasMissoes = [...(usuario.missoes_concluidas || []), m.id];
      const novaPontuacao = (usuario.pontuacao || 0) + m.pontosRecompensa;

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

      mostrarAlerta('Parabéns!', `Você resgatou +${m.pontosRecompensa} pontos!`);
    } catch (erro) {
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
        {/* Painel Flutuante de Missões (#3D4933) */}
        <View style={estilos.painelMissoes}>
          <Text style={estilos.tituloSecao}>Missões</Text>

          {missoes.map((m) => {
            let progresso = 0;
            if (m.tipo === 'concluir_topico') {
              progresso = usuario?.topicos_concluidos?.length || 0;
            } else if (m.tipo === 'concluir_exercicio') {
              progresso = usuario?.exercicios_concluidos?.length || 0;
            }

            const pronta = progresso >= m.meta;
            const resgatada = Boolean(usuario?.missoes_concluidas?.includes(m.id || ''));

            return (
              <MissionCard
                key={m.id}
                missao={m}
                progressoAtual={progresso}
                totalNecessario={m.meta}
                concluida={pronta}
                resgatada={resgatada}
                aoResgatar={() => resgatar(m)}
                carregandoResgate={carregandoId === m.id}
              />
            );
          })}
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
    borderWidth: 2,
    borderColor: colors.cards,
    padding: 20,
    width: '100%',
    minHeight: 340,
  },
  tituloSecao: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheading,
    marginBottom: 14,
  },
});
