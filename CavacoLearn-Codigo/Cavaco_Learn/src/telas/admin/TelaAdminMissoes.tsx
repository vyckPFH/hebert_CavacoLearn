import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Button, Input } from '../../componentes';
import {
  adicionarMissao,
  atualizarMissao,
  listarMissoes,
  removerMissao,
} from '../../services/missoes';
import { listarNiveis } from '../../services/niveis';
import { listarTopicosPorNivel } from '../../services/topicos';
import { listarExerciciosPorNivel } from '../../services/exercicios';
import { listarMusicas } from '../../services/musicas';
import { Missao, TipoMissao } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin, confirmarRemocao } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';
import Seletor, { OpcaoSeletor } from '../../componentes/Seletor';

async function listarOpcoesAlvo(tipo: TipoMissao): Promise<OpcaoSeletor[]> {
  if (tipo === 'desbloquear_musica') {
    const musicas = await listarMusicas();
    return musicas.flatMap((musica) =>
      musica.id ? [{ valor: musica.id, rotulo: `${musica.titulo} — ${musica.artista}` }] : []
    );
  }

  const niveis = await listarNiveis();
  const opcoes: OpcaoSeletor[] = [];
  for (const nivel of niveis) {
    if (!nivel.id) continue;
    const itens =
      tipo === 'concluir_topico'
        ? await listarTopicosPorNivel(nivel.id)
        : await listarExerciciosPorNivel(nivel.id);
    for (const item of itens) {
      if (item.id) opcoes.push({ valor: item.id, rotulo: `${nivel.titulo} — ${item.ordem}. ${item.titulo}` });
    }
  }
  return opcoes;
}

const tiposMissao: [TipoMissao, string][] = [
  ['concluir_topico', 'Concluir tópico'],
  ['concluir_exercicio', 'Concluir exercício'],
  ['desbloquear_musica', 'Desbloquear música'],
];

export default function TelaAdminMissoes() {
  const usuario = useAdminGuard();
  const [missoes, setMissoes] = useState<Missao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);
  const [editando, setEditando] = useState('');
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [pontos, setPontos] = useState('10');
  const [tipo, setTipo] = useState<TipoMissao>('concluir_topico');
  const [meta, setMeta] = useState('1');
  const [alvoId, setAlvoId] = useState('');
  const [alvos, setAlvos] = useState<OpcaoSeletor[]>([]);
  const [carregandoAlvos, setCarregandoAlvos] = useState(true);
  const [erroAlvos, setErroAlvos] = useState(false);
  const [recarregarAlvos, setRecarregarAlvos] = useState(0);

  useEffect(() => {
    if (!usuario) return;
    let ativo = true;
    setCarregando(true);
    setErro(false);
    listarMissoes()
      .then((lista) => {
        if (ativo) setMissoes(lista);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar missões administrativas:', erroConsulta);
        if (ativo) setErro(true);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [usuario, recarregar]);

  useEffect(() => {
    if (!usuario) return;
    let ativo = true;
    setCarregandoAlvos(true);
    setErroAlvos(false);
    setAlvos([]);
    listarOpcoesAlvo(tipo)
      .then((opcoes) => {
        if (ativo) setAlvos(opcoes);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar alvos das missões:', erroConsulta);
        if (ativo) setErroAlvos(true);
      })
      .finally(() => {
        if (ativo) setCarregandoAlvos(false);
      });
    return () => {
      ativo = false;
    };
  }, [usuario, tipo, recarregarAlvos]);

  function limparFormulario() {
    setEditando('');
    setTitulo('');
    setDescricao('');
    setPontos('10');
    setTipo('concluir_topico');
    setMeta('1');
    setAlvoId('');
  }

  async function salvar() {
    if (!titulo.trim() || !descricao.trim()) {
      Alert.alert('Campos obrigatórios', 'Informe o título e a descrição da missão.');
      return;
    }
    const pontosNumero = Number(pontos);
    const metaNumero = Number(meta);
    if (!Number.isInteger(pontosNumero) || pontosNumero < 0 || !Number.isInteger(metaNumero) || metaNumero < 1) {
      Alert.alert('Campos inválidos', 'Pontos não podem ser negativos e a meta deve ser um inteiro positivo.');
      return;
    }
    if (alvoId && metaNumero !== 1) {
      Alert.alert('Meta inválida', 'Ao selecionar um alvo específico, a meta deve ser 1.');
      return;
    }
    if (alvoId && !alvos.some((alvo) => alvo.valor === alvoId)) {
      Alert.alert('Alvo inválido', 'Selecione um alvo válido ou escolha contar todas as ações.');
      return;
    }
    try {
      const dados: Omit<Missao, 'id'> = {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        pontosRecompensa: pontosNumero,
        tipo,
        meta: metaNumero,
      };
      if (alvoId) dados.alvoId = alvoId;
      if (editando) await atualizarMissao(editando, dados);
      else await adicionarMissao(dados);
      limparFormulario();
      setRecarregar((valor) => valor + 1);
      Alert.alert('Sucesso', 'Missão salva.');
    } catch (erroSalvar) {
      Alert.alert('Erro', erroSalvar instanceof Error ? erroSalvar.message : 'Não foi possível salvar a missão.');
    }
  }

  if (!usuario) return null;

  return (
    <PaginaAdmin titulo="Gerenciar missões" usuario={usuario}>
      <ScrollView>
        <Text style={estilosAdmin.tituloSecao}>{editando ? 'Editar missão' : 'Cadastrar missão'}</Text>
        <Input rotulo="Título" valor={titulo} aoMudar={setTitulo} placeholder="Título da missão" />
        <Input rotulo="Descrição" valor={descricao} aoMudar={setDescricao} placeholder="Descrição da missão" />
        <Input rotulo="Pontos de recompensa" valor={pontos} aoMudar={setPontos} placeholder="10" />
        <Text style={estilosAdmin.rotulo}>Tipo de missão</Text>
        <View style={estilosAdmin.opcoes}>
          {tiposMissao.map(([valor, rotulo]) => (
            <TouchableOpacity
              key={valor}
              style={[estilosAdmin.opcao, tipo === valor && estilosAdmin.opcaoAtiva]}
              onPress={() => {
                setTipo(valor);
                setAlvoId('');
              }}
            >
              <Text style={estilosAdmin.textoOpcao}>{rotulo}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Input rotulo="Meta" valor={meta} aoMudar={setMeta} placeholder="1" />
        <Seletor
          rotulo="Alvo específico (opcional)"
          valor={alvoId}
          aoMudar={setAlvoId}
          opcoes={alvos}
          placeholder="Contar todas as ações deste tipo"
          desabilitado={carregandoAlvos || erroAlvos}
        />
        {erroAlvos ? (
          <Button
            texto="TENTAR CARREGAR ALVOS"
            tipo="secundario"
            aoClicar={() => setRecarregarAlvos((valor) => valor + 1)}
          />
        ) : null}
        {!carregandoAlvos && !erroAlvos && alvos.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>Não há conteúdos disponíveis para selecionar como alvo.</Text>
        ) : null}
        <Button texto={editando ? 'SALVAR ALTERAÇÕES' : 'CADASTRAR MISSÃO'} aoClicar={() => void salvar()} />
        {editando ? <Button texto="CANCELAR EDIÇÃO" tipo="secundario" aoClicar={limparFormulario} /> : null}

        <Text style={[estilosAdmin.tituloSecao, { marginTop: 24 }]}>Missões cadastradas</Text>
        {carregando ? (
          <ActivityIndicator size="large" color={colors.titulo} />
        ) : erro ? (
          <Button texto="TENTAR NOVAMENTE" tipo="secundario" aoClicar={() => setRecarregar((v) => v + 1)} />
        ) : missoes.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>Nenhuma missão cadastrada.</Text>
        ) : (
          missoes.map((missao) => (
            <RegistroAdmin
              key={missao.id}
              titulo={missao.titulo}
              descricao={`${missao.descricao} • Meta: ${missao.meta} • Recompensa: ${missao.pontosRecompensa} pontos`}
              aoEditar={() => {
                setEditando(missao.id ?? '');
                setTitulo(missao.titulo);
                setDescricao(missao.descricao);
                setPontos(String(missao.pontosRecompensa));
                setTipo(missao.tipo);
                setMeta(String(missao.meta));
                setAlvoId(missao.alvoId ?? '');
              }}
              aoRemover={() => {
                if (!missao.id) return;
                confirmarRemocao(missao.titulo, () => removerMissao(missao.id ?? ''), () => setRecarregar((v) => v + 1));
              }}
            />
          ))
        )}
      </ScrollView>
    </PaginaAdmin>
  );
}
