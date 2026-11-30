import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Cabecalho, TopicCard, ExerciseCard } from '../componentes';
import { buscarNivel } from '../services/niveis';
import { listarTopicosPorNivel } from '../services/topicos';
import { listarExerciciosPorNivel } from '../services/exercicios';
import { getUsuarioLogado } from '../services/SessaoService';
import { Nivel, Topico, Exercicio, Usuario } from '../types';
import { colors, radius, typography } from '../theme';

export default function TelaNivel() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());
  const [nivel, setNivel] = useState<Nivel>({
    id: id || 'nivel_1',
    titulo: 'Nível 1 - Introdução',
    ordem: 1,
    descricao: 'Primeiros passos no cavaquinho',
  });
  const [topicos, setTopicos] = useState<Topico[]>([]);
  const [exercicios, setExercicios] = useState<Exercicio[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const usuarioAtual = getUsuarioLogado();
      if (!usuarioAtual) {
        router.replace('/');
        return;
      }
      setUsuario({ ...usuarioAtual });

      const nivelId = id || 'nivel_1';
      let ativo = true;

      async function carregar() {
        setCarregando(true);
        try {
          const [nivelEncontrado, listaTopicos, listaExercicios] = await Promise.all([
            buscarNivel(nivelId),
            listarTopicosPorNivel(nivelId),
            listarExerciciosPorNivel(nivelId),
          ]);
          if (!ativo) return;

          if (nivelEncontrado) {
            setNivel(nivelEncontrado);
          }
          setTopicos(listaTopicos);
          setExercicios(listaExercicios);
        } catch (erro) {
          console.error('Erro ao carregar conteúdos:', erro);
        } finally {
          if (ativo) setCarregando(false);
        }
      }

      carregar();
      return () => {
        ativo = false;
      };
    }, [id])
  );

  const nomeExibicao = usuario?.nome || 'Nick';

  return (
    <View style={estilos.tela}>
      <Cabecalho
        subtitulo={`Olá, ${nomeExibicao} !`}
        aoVoltar={() => router.back()}
      />

      <ScrollView contentContainerStyle={estilos.conteudo}>
        {/* Painel de Aulas conforme imagem (Cards #3D4933) */}
        <View style={estilos.painelAulas}>
          <Text style={estilos.tituloNivel}>
            Nível {nivel.ordem}
          </Text>

          {carregando ? (
            <Text style={estilos.textoVazio}>Carregando tópicos...</Text>
          ) : (
            <>
              {topicos.length === 0 ? (
                <Text style={estilos.textoVazio}>Nenhum tópico cadastrado.</Text>
              ) : (
                topicos.map((topico) => {
                  const feito = Boolean(topico.id && usuario?.topicos_concluidos?.includes(topico.id));
                  return (
                    <TopicCard
                      key={topico.id}
                      topico={topico}
                      concluido={feito}
                      aoAcessar={() => {
                        if (topico.id) {
                          router.push('/conteudo/topico/' + topico.id);
                        }
                      }}
                    />
                  );
                })
              )}

              {exercicios.length > 0 ? (
                <View style={estilos.secaoExercicios}>
                  <Text style={estilos.subtituloExercicios}>Exercícios</Text>
                  {exercicios.map((exercicio) => {
                    const feito = Boolean(exercicio.id && usuario?.exercicios_concluidos?.includes(exercicio.id));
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
  painelAulas: {
    backgroundColor: colors.cards,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.cards,
    padding: 20,
    width: '100%',
    minHeight: 340,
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
    fontStyle: 'italic',
    paddingVertical: 12,
  },
  secaoExercicios: {
    marginTop: 16,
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
