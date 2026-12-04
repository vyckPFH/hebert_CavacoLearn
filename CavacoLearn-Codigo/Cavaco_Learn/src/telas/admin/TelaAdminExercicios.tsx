import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text } from 'react-native';
import { Button, Input } from '../../componentes';
import Seletor from '../../componentes/Seletor';
import EditorBlocosAdmin, { validarBlocosAdmin } from '../../componentes/EditorBlocosAdmin';
import { listarNiveis } from '../../services/niveis';
import {
  adicionarExercicio,
  atualizarExercicio,
  listarExerciciosPorNivel,
  removerExercicio,
} from '../../services/exercicios';
import { BlocoConteudo, Exercicio, Nivel } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin, confirmarRemocao } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';

export default function TelaAdminExercicios() {
  const usuario = useAdminGuard();
  const [niveis, setNiveis] = useState<Nivel[]>([]);
  const [nivelId, setNivelId] = useState('');
  const [exercicios, setExercicios] = useState<Exercicio[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);
  const [editando, setEditando] = useState('');
  const [titulo, setTitulo] = useState('');
  const [ordem, setOrdem] = useState('1');
  const [pontos, setPontos] = useState('10');
  const [blocos, setBlocos] = useState<BlocoConteudo[]>([]);

  useEffect(() => {
    if (!usuario) return;
    let ativo = true;
    listarNiveis()
      .then((lista) => {
        if (!ativo) return;
        setNiveis(lista);
        setNivelId((atual) => atual || lista[0]?.id || '');
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar níveis para exercícios:', erroConsulta);
        if (ativo) setErro(true);
      });
    return () => {
      ativo = false;
    };
  }, [usuario]);

  useEffect(() => {
    if (!usuario || !nivelId) {
      setExercicios([]);
      setCarregando(false);
      return;
    }
    let ativo = true;
    setCarregando(true);
    setErro(false);
    listarExerciciosPorNivel(nivelId)
      .then((lista) => {
        if (ativo) setExercicios(lista);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar exercícios:', erroConsulta);
        if (ativo) setErro(true);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [usuario, nivelId, recarregar]);

  function limparFormulario() {
    setEditando('');
    setTitulo('');
    setOrdem('1');
    setPontos('10');
    setBlocos([]);
  }

  async function salvar() {
    if (!nivelId) {
      Alert.alert('Nível obrigatório', 'Cadastre e selecione um nível antes de criar exercícios.');
      return;
    }
    if (!titulo.trim()) {
      Alert.alert('Campo obrigatório', 'Informe o título do exercício.');
      return;
    }
    const ordemNumero = Number(ordem);
    const pontosNumero = Number(pontos);
    if (!Number.isInteger(ordemNumero) || ordemNumero < 1 || !Number.isInteger(pontosNumero) || pontosNumero < 0) {
      Alert.alert('Campos inválidos', 'A ordem deve ser positiva e os pontos não podem ser negativos.');
      return;
    }
    const erroBlocos = validarBlocosAdmin(blocos);
    if (erroBlocos) {
      Alert.alert('Conteúdo incompleto', erroBlocos);
      return;
    }
    try {
      const dados = {
        nivelId,
        titulo: titulo.trim(),
        ordem: ordemNumero,
        pontosRecompensa: pontosNumero,
        blocos,
      };
      if (editando) await atualizarExercicio(editando, dados);
      else await adicionarExercicio(dados);
      limparFormulario();
      setRecarregar((valor) => valor + 1);
      Alert.alert('Sucesso', 'Exercício salvo.');
    } catch (erroSalvar) {
      Alert.alert('Erro', erroSalvar instanceof Error ? erroSalvar.message : 'Não foi possível salvar o exercício.');
    }
  }

  if (!usuario) return null;

  return (
    <PaginaAdmin titulo="Gerenciar exercícios" usuario={usuario}>
      <ScrollView>
        <Seletor
          rotulo="Nível relacionado"
          valor={nivelId}
          aoMudar={setNivelId}
          opcoes={niveis.flatMap((nivel) =>
            nivel.id ? [{ valor: nivel.id, rotulo: `${nivel.ordem}. ${nivel.titulo}` }] : []
          )}
          placeholder="Selecione o nível"
          desabilitado={niveis.length === 0}
        />
        <Text style={estilosAdmin.tituloSecao}>{editando ? 'Editar exercício' : 'Cadastrar exercício'}</Text>
        <Input rotulo="Título" valor={titulo} aoMudar={setTitulo} placeholder="Título do exercício" />
        <Input rotulo="Ordem" valor={ordem} aoMudar={setOrdem} placeholder="1" />
        <Input rotulo="Pontos de recompensa" valor={pontos} aoMudar={setPontos} placeholder="10" />
        <EditorBlocosAdmin blocos={blocos} aoMudar={setBlocos} />
        <Button texto={editando ? 'SALVAR ALTERAÇÕES' : 'CADASTRAR EXERCÍCIO'} aoClicar={() => void salvar()} />
        {editando ? <Button texto="CANCELAR EDIÇÃO" tipo="secundario" aoClicar={limparFormulario} /> : null}

        <Text style={[estilosAdmin.tituloSecao, { marginTop: 24 }]}>Exercícios cadastrados</Text>
        {!niveis.length ? (
          <Text style={estilosAdmin.textoEstado}>Cadastre um nível antes de adicionar exercícios.</Text>
        ) : carregando ? (
          <ActivityIndicator size="large" color={colors.titulo} />
        ) : erro ? (
          <Button texto="TENTAR NOVAMENTE" tipo="secundario" aoClicar={() => setRecarregar((v) => v + 1)} />
        ) : exercicios.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>Nenhum exercício cadastrado para este nível.</Text>
        ) : (
          exercicios.map((exercicio) => (
            <RegistroAdmin
              key={exercicio.id}
              titulo={`${exercicio.ordem}. ${exercicio.titulo}`}
              descricao={`Recompensa: ${exercicio.pontosRecompensa} pontos`}
              aoEditar={() => {
                setEditando(exercicio.id ?? '');
                setTitulo(exercicio.titulo);
                setOrdem(String(exercicio.ordem));
                setPontos(String(exercicio.pontosRecompensa));
                setNivelId(exercicio.nivelId);
                setBlocos(exercicio.blocos ?? []);
              }}
              aoRemover={() => {
                if (!exercicio.id) return;
                confirmarRemocao(
                  exercicio.titulo,
                  () => removerExercicio(exercicio.id ?? ''),
                  () => setRecarregar((v) => v + 1)
                );
              }}
            />
          ))
        )}
      </ScrollView>
    </PaginaAdmin>
  );
}
