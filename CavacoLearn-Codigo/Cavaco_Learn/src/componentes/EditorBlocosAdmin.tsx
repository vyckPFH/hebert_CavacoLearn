import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BlocoConteudo, TipoBloco } from '../types';
import Button from './Button';
import CampoTextoLongo from './CampoTextoLongo';
import Input from './Input';
import Seletor, { OpcaoSeletor } from './Seletor';
import { colors, radius, typography } from '../theme';

type TipoBlocoEditavel = Extract<TipoBloco, 'texto' | 'enunciado' | 'cifra' | 'diagrama_acorde'>;

const OPCOES_TIPO_BLOCO: { valor: TipoBlocoEditavel; rotulo: string }[] = [
  { valor: 'texto', rotulo: 'Texto' },
  { valor: 'enunciado', rotulo: 'Enunciado' },
  { valor: 'cifra', rotulo: 'Cifra' },
  { valor: 'diagrama_acorde', rotulo: 'Diagrama de acorde' },
];

const OPCOES_DEDO: OpcaoSeletor[] = [0, 1, 2, 3, 4].map((valor) => ({
  valor: String(valor),
  rotulo: valor === 0 ? 'Sem dedo' : `Dedo ${valor}`,
}));

const OPCOES_CASA: OpcaoSeletor[] = Array.from({ length: 13 }, (_, valor) => ({
  valor: String(valor),
  rotulo: valor === 0 ? 'Solta' : `Casa ${valor}`,
}));

type EditorBlocosAdminProps = {
  blocos: BlocoConteudo[];
  aoMudar: (blocos: BlocoConteudo[]) => void;
};

function ordenar(blocos: BlocoConteudo[]): BlocoConteudo[] {
  return blocos.map((bloco, indice) => ({ ...bloco, ordem: indice + 1 }));
}

function ehTipoEditavel(tipo: string): tipo is TipoBlocoEditavel {
  return OPCOES_TIPO_BLOCO.some((opcao) => opcao.valor === tipo);
}

export function validarBlocosAdmin(blocos: BlocoConteudo[]): string | null {
  for (const [indice, bloco] of blocos.entries()) {
    const config = bloco.configuracao ?? {};
    if (bloco.tipo === 'texto' || bloco.tipo === 'enunciado') {
      if (!config.texto?.trim()) {
        return `Preencha o texto do bloco ${indice + 1}.`;
      }
    } else if (bloco.tipo === 'cifra') {
      if (!(config.conteudoCifra || config.texto)?.trim()) {
        return `Preencha a cifra do bloco ${indice + 1}.`;
      }
    } else if (bloco.tipo === 'diagrama_acorde') {
      if (!config.acorde?.trim()) {
        return `Informe o nome do acorde no bloco ${indice + 1}.`;
      }
      if (
        config.dedos &&
        (config.dedos.length !== 4 ||
          config.dedos.some((valor) => !Number.isInteger(valor) || valor < 0 || valor > 4))
      ) {
        return `Confira os dedos informados no bloco ${indice + 1}.`;
      }
      if (
        config.cordas &&
        (config.cordas.length !== 4 ||
          config.cordas.some((valor) => !Number.isInteger(valor) || valor < 0 || valor > 12))
      ) {
        return `Confira as casas informadas no bloco ${indice + 1}.`;
      }
    }
  }

  return null;
}

export default function EditorBlocosAdmin({ blocos, aoMudar }: EditorBlocosAdminProps) {
  const [tipoNovo, setTipoNovo] = useState<TipoBlocoEditavel>('texto');
  const ordenados = ordenar([...blocos].sort((a, b) => a.ordem - b.ordem));

  function atualizarBloco(indice: number, configuracao: BlocoConteudo['configuracao']) {
    const novosBlocos = [...ordenados];
    novosBlocos[indice] = { ...novosBlocos[indice], configuracao };
    aoMudar(ordenar(novosBlocos));
  }

  function adicionarBloco() {
    const configuracao: BlocoConteudo['configuracao'] =
      tipoNovo === 'cifra'
        ? { conteudoCifra: '' }
        : tipoNovo === 'diagrama_acorde'
        ? { acorde: '' }
        : { texto: '' };
    aoMudar(
      ordenar([
        ...ordenados,
        { ordem: ordenados.length + 1, tipo: tipoNovo, configuracao },
      ])
    );
  }

  function moverBloco(indice: number, deslocamento: -1 | 1) {
    const destino = indice + deslocamento;
    if (destino < 0 || destino >= ordenados.length) return;
    const novosBlocos = [...ordenados];
    [novosBlocos[indice], novosBlocos[destino]] = [novosBlocos[destino], novosBlocos[indice]];
    aoMudar(ordenar(novosBlocos));
  }

  function removerBloco(indice: number) {
    aoMudar(ordenar(ordenados.filter((_, indiceAtual) => indiceAtual !== indice)));
  }

  function atualizarListaNumerica(
    indice: number,
    campo: 'cordas' | 'dedos',
    posicao: number,
    valor: string
  ) {
    const numero = Number(valor);
    if (!Number.isInteger(numero)) return;
    const atual = ordenados[indice].configuracao[campo] ?? [0, 0, 0, 0];
    const lista = [...atual];
    lista[posicao] = numero;
    atualizarBloco(indice, { ...ordenados[indice].configuracao, [campo]: lista });
  }

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Blocos de conteúdo</Text>
      <Text style={estilos.ajuda}>Adicione e ordene os conteúdos que serão exibidos ao aluno.</Text>

      {ordenados.map((bloco, indice) => {
        const rotuloTipo = OPCOES_TIPO_BLOCO.find((opcao) => opcao.valor === bloco.tipo)?.rotulo;
        const configuracao = bloco.configuracao ?? {};

        return (
          <View key={bloco.id ?? `${bloco.tipo}-${indice}`} style={estilos.bloco}>
            <Text style={estilos.tituloBloco}>
              Bloco {indice + 1} — {rotuloTipo ?? bloco.tipo}
            </Text>

            {ehTipoEditavel(bloco.tipo) ? (
              <>
                {(bloco.tipo === 'texto' || bloco.tipo === 'enunciado') && (
                  <CampoTextoLongo
                    rotulo={bloco.tipo === 'enunciado' ? 'Enunciado' : 'Texto'}
                    valor={configuracao.texto ?? ''}
                    aoMudar={(texto) => atualizarBloco(indice, { ...configuracao, texto })}
                    placeholder="Escreva o conteúdo exibido ao aluno"
                  />
                )}
                {bloco.tipo === 'cifra' && (
                  <>
                    <CampoTextoLongo
                      rotulo="Cifra"
                      valor={configuracao.conteudoCifra ?? configuracao.texto ?? ''}
                      aoMudar={(conteudoCifra) =>
                        atualizarBloco(indice, { ...configuracao, conteudoCifra, texto: undefined })
                      }
                      placeholder={'Ex.: Am       Dm\nEu vou tocar...'}
                    />
                    <Input
                      rotulo="Acordes utilizados (separados por vírgula)"
                      valor={(configuracao.acordesUtilizados ?? []).join(', ')}
                      aoMudar={(texto) => {
                        const acordesUtilizados = texto
                          .split(',')
                          .map((acorde) => acorde.trim())
                          .filter(Boolean);
                        atualizarBloco(indice, { ...configuracao, acordesUtilizados });
                      }}
                      placeholder="Am, Dm, E7"
                    />
                  </>
                )}
                {bloco.tipo === 'diagrama_acorde' && (
                  <>
                    <Input
                      rotulo="Nome do acorde"
                      valor={configuracao.acorde ?? ''}
                      aoMudar={(acorde) => atualizarBloco(indice, { ...configuracao, acorde })}
                      placeholder="Ex.: C"
                    />
                    <Text style={estilos.rotuloOpcional}>Posição dos dedos (opcional)</Text>
                    <View style={estilos.linhaSeletores}>
                      {[0, 1, 2, 3].map((posicao) => (
                        <View key={`dedo-${posicao}`} style={estilos.seletor}>
                          <Seletor
                            rotulo={`${4 - posicao}ª corda`}
                            valor={String(configuracao.dedos?.[posicao] ?? 0)}
                            aoMudar={(valor) => atualizarListaNumerica(indice, 'dedos', posicao, valor)}
                            opcoes={OPCOES_DEDO}
                            placeholder="Sem dedo"
                          />
                        </View>
                      ))}
                    </View>
                    <Text style={estilos.rotuloOpcional}>Casas das cordas (opcional)</Text>
                    <View style={estilos.linhaSeletores}>
                      {[0, 1, 2, 3].map((posicao) => (
                        <View key={`casa-${posicao}`} style={estilos.seletor}>
                          <Seletor
                            rotulo={`${4 - posicao}ª corda`}
                            valor={String(configuracao.cordas?.[posicao] ?? 0)}
                            aoMudar={(valor) => atualizarListaNumerica(indice, 'cordas', posicao, valor)}
                            opcoes={OPCOES_CASA}
                            placeholder="Solta"
                          />
                        </View>
                      ))}
                    </View>
                    <Button
                      texto="LIMPAR POSIÇÕES"
                      tipo="secundario"
                      aoClicar={() =>
                        atualizarBloco(indice, {
                          ...configuracao,
                          dedos: undefined,
                          cordas: undefined,
                        })
                      }
                    />
                  </>
                )}
              </>
            ) : (
              <Text style={estilos.ajuda}>
                Este tipo de bloco é preservado, mas ainda não pode ser editado por este gerenciador.
              </Text>
            )}

            {ehTipoEditavel(bloco.tipo) ? (
              <View style={estilos.acoes}>
                <TouchableOpacity
                  style={estilos.acao}
                  onPress={() => moverBloco(indice, -1)}
                  disabled={indice === 0}
                  accessibilityRole="button"
                  accessibilityLabel="Mover bloco para cima"
                >
                  <Text style={estilos.textoAcao}>Subir</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={estilos.acao}
                  onPress={() => moverBloco(indice, 1)}
                  disabled={indice === ordenados.length - 1}
                  accessibilityRole="button"
                  accessibilityLabel="Mover bloco para baixo"
                >
                  <Text style={estilos.textoAcao}>Descer</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[estilos.acao, estilos.acaoRemover]}
                  onPress={() => removerBloco(indice)}
                  accessibilityRole="button"
                  accessibilityLabel="Remover bloco"
                >
                  <Text style={estilos.textoAcao}>Remover bloco</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        );
      })}

      <Seletor
        rotulo="Tipo de bloco"
        valor={tipoNovo}
        aoMudar={(valor) =>
          setTipoNovo(OPCOES_TIPO_BLOCO.find((opcao) => opcao.valor === valor)?.valor ?? 'texto')
        }
        opcoes={OPCOES_TIPO_BLOCO.map(({ valor, rotulo }) => ({ valor, rotulo }))}
        placeholder="Selecione o tipo de bloco"
      />
      <Button texto="ADICIONAR BLOCO" tipo="secundario" aoClicar={adicionarBloco} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 16,
  },
  titulo: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheading,
    marginBottom: 4,
  },
  ajuda: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
    marginBottom: 10,
  },
  bloco: {
    width: '100%',
    backgroundColor: colors.cards,
    borderWidth: 1,
    borderColor: colors.bordas,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 12,
  },
  tituloBloco: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.body,
    marginBottom: 10,
  },
  rotuloOpcional: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
    marginBottom: 6,
  },
  linhaSeletores: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  seletor: {
    flexGrow: 1,
    flexBasis: 130,
  },
  acoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  acao: {
    backgroundColor: colors.botoes,
    borderWidth: 1,
    borderColor: colors.bordas,
    borderRadius: radius.pill,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  acaoRemover: {
    borderColor: colors.logoutBordas,
  },
  textoAcao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
  },
});
