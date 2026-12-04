import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text } from 'react-native';
import { Button, Input } from '../../componentes';
import { listarNiveis } from '../../services/niveis';
import { adicionarTopico, atualizarTopico, listarTopicosPorNivel, removerTopico } from '../../services/topicos';
import { BlocoConteudo, Nivel, Topico } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin, confirmarRemocao } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';
import Seletor from '../../componentes/Seletor';
import EditorBlocosAdmin, { validarBlocosAdmin } from '../../componentes/EditorBlocosAdmin';

export default function TelaAdminTopicos() {
  const usuario = useAdminGuard();
  const [niveis, setNiveis] = useState<Nivel[]>([]);
  const [nivelId, setNivelId] = useState('');
  const [topicos, setTopicos] = useState<Topico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);
  const [editando, setEditando] = useState('');
  const [titulo, setTitulo] = useState('');
  const [ordem, setOrdem] = useState('1');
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
        console.error('Erro ao carregar níveis para tópicos:', erroConsulta);
        if (ativo) setErro(true);
      });
    return () => {
      ativo = false;
    };
  }, [usuario]);

  useEffect(() => {
    if (!usuario || !nivelId) {
      setTopicos([]);
      setCarregando(false);
      return;
    }
    let ativo = true;
    setCarregando(true);
    setErro(false);
    listarTopicosPorNivel(nivelId)
      .then((lista) => {
        if (ativo) setTopicos(lista);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar tópicos:', erroConsulta);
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
    setBlocos([]);
  }

  async function salvar() {
    if (!nivelId) {
      Alert.alert('Nível obrigatório', 'Cadastre e selecione um nível antes de criar tópicos.');
      return;
    }
    if (!titulo.trim()) {
      Alert.alert('Campo obrigatório', 'Informe o título do tópico.');
      return;
    }
    const ordemNumero = Number(ordem);
    if (!Number.isInteger(ordemNumero) || ordemNumero < 1) {
      Alert.alert('Campo inválido', 'A ordem deve ser um inteiro maior que zero.');
      return;
    }
    const erroBlocos = validarBlocosAdmin(blocos);
    if (erroBlocos) {
      Alert.alert('Conteúdo incompleto', erroBlocos);
      return;
    }
    try {
      const dados: Omit<Topico, 'id'> = {
        nivelId,
        titulo: titulo.trim(),
        ordem: ordemNumero,
        blocos,
      };
      if (editando) await atualizarTopico(editando, dados);
      else await adicionarTopico(dados);
      limparFormulario();
      setRecarregar((valor) => valor + 1);
      Alert.alert('Sucesso', 'Tópico salvo.');
    } catch (erroSalvar) {
      Alert.alert('Erro', erroSalvar instanceof Error ? erroSalvar.message : 'Não foi possível salvar o tópico.');
    }
  }

  if (!usuario) return null;

  return (
    <PaginaAdmin titulo="Gerenciar tópicos" usuario={usuario}>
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
        <Text style={estilosAdmin.tituloSecao}>{editando ? 'Editar tópico' : 'Cadastrar tópico'}</Text>
        <Input rotulo="Título" valor={titulo} aoMudar={setTitulo} placeholder="Título do tópico" />
        <Input rotulo="Ordem" valor={ordem} aoMudar={setOrdem} placeholder="1" />
        <EditorBlocosAdmin blocos={blocos} aoMudar={setBlocos} />
        <Button texto={editando ? 'SALVAR ALTERAÇÕES' : 'CADASTRAR TÓPICO'} aoClicar={() => void salvar()} />
        {editando ? <Button texto="CANCELAR EDIÇÃO" tipo="secundario" aoClicar={limparFormulario} /> : null}

        <Text style={[estilosAdmin.tituloSecao, { marginTop: 24 }]}>Tópicos cadastrados</Text>
        {!niveis.length ? (
          <Text style={estilosAdmin.textoEstado}>Cadastre um nível antes de adicionar tópicos.</Text>
        ) : carregando ? (
          <ActivityIndicator size="large" color={colors.titulo} />
        ) : erro ? (
          <Button texto="TENTAR NOVAMENTE" tipo="secundario" aoClicar={() => setRecarregar((v) => v + 1)} />
        ) : topicos.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>Nenhum tópico cadastrado para este nível.</Text>
        ) : (
          topicos.map((topico) => (
            <RegistroAdmin
              key={topico.id}
              titulo={`${topico.ordem}. ${topico.titulo}`}
              aoEditar={() => {
                setEditando(topico.id ?? '');
                setTitulo(topico.titulo);
                setOrdem(String(topico.ordem));
                setBlocos(topico.blocos ?? []);
              }}
              aoRemover={() => {
                if (!topico.id) return;
                confirmarRemocao(topico.titulo, () => removerTopico(topico.id ?? ''), () => setRecarregar((v) => v + 1));
              }}
            />
          ))
        )}
      </ScrollView>
    </PaginaAdmin>
  );
}
