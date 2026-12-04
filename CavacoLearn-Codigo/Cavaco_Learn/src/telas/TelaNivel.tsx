import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Button, Cabecalho, ExerciseCard, TopicCard } from '../componentes';
import { buscarNivel } from '../services/niveis';
import { listarTopicosPorNivel } from '../services/topicos';
import { listarExerciciosPorNivel } from '../services/exercicios';
import { getUsuarioLogado } from '../services/SessaoService';
import { Exercicio, Nivel, Topico, Usuario } from '../types';
import { colors, radius, typography } from '../theme';

export default function TelaNivel() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const nivelId = typeof id === 'string' ? id : '';
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [nivel, setNivel] = useState<Nivel | null>(null);
  const [topicos, setTopicos] = useState<Topico[]>([]);
  const [exercicios, setExercicios] = useState<Exercicio[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);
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
      setMensagemErro(null);
      setNivel(null);
      setTopicos([]);
      setExercicios([]);

      if (!nivelId) {
        setMensagemErro('Identificador do nível inválido.');
        setCarregando(false);
        return () => {
          ativo = false;
        };
      }

      async function carregar() {
        try {
          const nivelEncontrado = await buscarNivel(nivelId);
          if (!ativo) return;
          if (!nivelEncontrado) {
            setMensagemErro('Nível não encontrado. Volte à lista e escolha outro nível.');
            return;
          }

          const [listaTopicos, listaExercicios] = await Promise.all([
            listarTopicosPorNivel(nivelId),
            listarExerciciosPorNivel(nivelId),
          ]);
          if (!ativo) return;

          setNivel(nivelEncontrado);
          setTopicos(listaTopicos);
          setExercicios(listaExercicios);
        } catch (erro) {
          console.error('Erro ao carregar conteúdos do nível:', erro);
          if (ativo) {
            setMensagemErro('Não foi possível carregar este nível. Tente novamente.');
          }
        } finally {
          if (ativo) setCarregando(false);
        }
      }

      void carregar();
      return () => {
        ativo = false;
      };
    }, [nivelId, recarregar])
  );

  return (
    <View style={estilos.tela}>
      <Cabecalho
        subtitulo={`Olá, ${usuario?.nome ?? ''} !`}
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.painelAulas}>
          {carregando ? (
            <View style={estilos.estado}>
              <ActivityIndicator size="large" color={colors.titulo} />
              <Text style={estilos.textoVazio}>Carregando conteúdos...</Text>
            </View>
          ) : mensagemErro ? (
            <View style={estilos.estado}>
              <Text style={estilos.textoVazio}>{mensagemErro}</Text>
              {nivelId ? (
                <Button
                  texto="TENTAR NOVAMENTE"
                  tipo="secundario"
                  aoClicar={() => setRecarregar((valor) => valor + 1)}
                />
              ) : null}
              <Button
                texto="VOLTAR AOS NÍVEIS"
                tipo="secundario"
                aoClicar={() => router.replace('/niveis')}
              />
            </View>
          ) : nivel ? (
            <>
              <Text style={estilos.tituloNivel}>Nível {nivel.ordem}</Text>

              {topicos.length === 0 ? (
                <Text style={estilos.textoVazio}>
                  {exercicios.length === 0
                    ? 'Nenhum tópico ou exercício cadastrado neste nível.'
                    : 'Nenhum tópico cadastrado neste nível.'}
                </Text>
              ) : null}

              {topicos.map((topico) => {
                const feito = Boolean(
                  topico.id && usuario?.topicos_concluidos?.includes(topico.id)
                );
                return (
                  <TopicCard
                    key={topico.id}
                    topico={topico}
                    concluido={feito}
                    aoAcessar={() => {
                      if (topico.id) router.push('/conteudo/topico/' + topico.id);
                    }}
                  />
                );
              })}
              {exercicios.length > 0 ? (
                <View style={estilos.secaoExercicios}>
                  <Text style={estilos.subtituloExercicios}>Exercícios</Text>
                  {exercicios.map((exercicio) => {
                    const feito = Boolean(
                      exercicio.id && usuario?.exercicios_concluidos?.includes(exercicio.id)
                    );
                    return (
                      <ExerciseCard
                        key={exercicio.id}
                        exercicio={exercicio}
                        concluido={feito}
                        aoAcessar={() => {
                          if (exercicio.id) {
                            router.push('/conteudo/exercicio/' + exercicio.id);
                          }
                        }}
                      />
                    );
                  })}
                </View>
              ) : null}
            </>
          ) : null}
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
  painelAulas: {
    backgroundColor: colors.cards,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.cards,
    padding: 20,
    width: '100%',
  },
  estado: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  tituloNivel: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheading,
    marginBottom: 12,
  },
  textoVazio: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 12,
  },
  secaoExercicios: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.bordas,
    paddingTop: 12,
  },
  subtituloExercicios: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodyLarge,
    marginBottom: 8,
  },
});
