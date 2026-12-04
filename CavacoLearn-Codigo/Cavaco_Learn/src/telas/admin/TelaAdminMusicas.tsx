import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Button, Input } from '../../componentes';
import EditorBlocosAdmin, { validarBlocosAdmin } from '../../componentes/EditorBlocosAdmin';
import { adicionarMusica, atualizarMusica, listarMusicas, removerMusica } from '../../services/musicas';
import { BlocoConteudo, DificuldadeMusica, Musica } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin, confirmarRemocao } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';

const dificuldades: DificuldadeMusica[] = ['iniciante', 'intermediario', 'avancado'];

export default function TelaAdminMusicas() {
  const usuario = useAdminGuard();
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);
  const [editando, setEditando] = useState('');
  const [titulo, setTitulo] = useState('');
  const [artista, setArtista] = useState('');
  const [tom, setTom] = useState('');
  const [dificuldade, setDificuldade] = useState<DificuldadeMusica>('iniciante');
  const [pontuacao, setPontuacao] = useState('0');
  const [blocos, setBlocos] = useState<BlocoConteudo[]>([]);

  useEffect(() => {
    if (!usuario) return;
    let ativo = true;
    setCarregando(true);
    setErro(false);
    listarMusicas()
      .then((lista) => {
        if (ativo) setMusicas(lista);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar músicas administrativas:', erroConsulta);
        if (ativo) setErro(true);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [usuario, recarregar]);

  function limparFormulario() {
    setEditando('');
    setTitulo('');
    setArtista('');
    setTom('');
    setDificuldade('iniciante');
    setPontuacao('0');
    setBlocos([]);
  }

  async function salvar() {
    if (!titulo.trim() || !artista.trim() || !tom.trim()) {
      Alert.alert('Campos obrigatórios', 'Título, artista e tom são obrigatórios.');
      return;
    }
    const pontuacaoNumero = Number(pontuacao);
    if (!Number.isInteger(pontuacaoNumero) || pontuacaoNumero < 0) {
      Alert.alert('Campo inválido', 'A pontuação para desbloqueio deve ser um inteiro não negativo.');
      return;
    }
    const erroBlocos = validarBlocosAdmin(blocos);
    if (erroBlocos) {
      Alert.alert('Conteúdo incompleto', erroBlocos);
      return;
    }
    try {
      const dados = {
        titulo: titulo.trim(),
        artista: artista.trim(),
        tom: tom.trim(),
        dificuldade,
        pontuacaoDesbloqueio: pontuacaoNumero,
        blocos,
      };
      if (editando) await atualizarMusica(editando, dados);
      else await adicionarMusica(dados);
      limparFormulario();
      setRecarregar((valor) => valor + 1);
      Alert.alert('Sucesso', 'Música salva.');
    } catch (erroSalvar) {
      Alert.alert('Erro', erroSalvar instanceof Error ? erroSalvar.message : 'Não foi possível salvar a música.');
    }
  }

  if (!usuario) return null;

  return (
    <PaginaAdmin titulo="Gerenciar músicas" usuario={usuario}>
      <ScrollView>
        <Text style={estilosAdmin.tituloSecao}>{editando ? 'Editar música' : 'Cadastrar música'}</Text>
        <Input rotulo="Título" valor={titulo} aoMudar={setTitulo} placeholder="Título da música" />
        <Input rotulo="Artista" valor={artista} aoMudar={setArtista} placeholder="Artista" />
        <Input rotulo="Tom" valor={tom} aoMudar={setTom} placeholder="Ex.: C" />
        <Text style={estilosAdmin.rotulo}>Dificuldade</Text>
        <View style={estilosAdmin.opcoes}>
          {dificuldades.map((item) => (
            <TouchableOpacity
              key={item}
              style={[estilosAdmin.opcao, dificuldade === item && estilosAdmin.opcaoAtiva]}
              onPress={() => setDificuldade(item)}
            >
              <Text style={estilosAdmin.textoOpcao}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Input rotulo="Pontuação para desbloqueio" valor={pontuacao} aoMudar={setPontuacao} placeholder="0" />
        <EditorBlocosAdmin blocos={blocos} aoMudar={setBlocos} />
        <Button texto={editando ? 'SALVAR ALTERAÇÕES' : 'CADASTRAR MÚSICA'} aoClicar={() => void salvar()} />
        {editando ? <Button texto="CANCELAR EDIÇÃO" tipo="secundario" aoClicar={limparFormulario} /> : null}

        <Text style={[estilosAdmin.tituloSecao, { marginTop: 24 }]}>Músicas cadastradas</Text>
        {carregando ? (
          <ActivityIndicator size="large" color={colors.titulo} />
        ) : erro ? (
          <Button texto="TENTAR NOVAMENTE" tipo="secundario" aoClicar={() => setRecarregar((v) => v + 1)} />
        ) : musicas.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>Nenhuma música cadastrada.</Text>
        ) : (
          musicas.map((musica) => (
            <RegistroAdmin
              key={musica.id}
              titulo={`${musica.titulo} - ${musica.artista}`}
              descricao={`Tom ${musica.tom} • ${musica.dificuldade ?? 'sem dificuldade'} • ${musica.pontuacaoDesbloqueio} pontos`}
              aoEditar={() => {
                setEditando(musica.id ?? '');
                setTitulo(musica.titulo);
                setArtista(musica.artista);
                setTom(musica.tom);
                setDificuldade(musica.dificuldade ?? 'iniciante');
                setPontuacao(String(musica.pontuacaoDesbloqueio));
                setBlocos(musica.blocos ?? []);
              }}
              aoRemover={() => {
                if (!musica.id) return;
                confirmarRemocao(musica.titulo, () => removerMusica(musica.id ?? ''), () => setRecarregar((v) => v + 1));
              }}
            />
          ))
        )}
      </ScrollView>
    </PaginaAdmin>
  );
}
