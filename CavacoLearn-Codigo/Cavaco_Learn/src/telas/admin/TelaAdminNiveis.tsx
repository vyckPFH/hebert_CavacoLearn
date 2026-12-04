import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text } from 'react-native';
import { Button, Input } from '../../componentes';
import { adicionarNivel, atualizarNivel, listarNiveis, removerNivel } from '../../services/niveis';
import { Nivel } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin, confirmarRemocao } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';

export default function TelaAdminNiveis() {
  const usuario = useAdminGuard();
  const [niveis, setNiveis] = useState<Nivel[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);
  const [editando, setEditando] = useState('');
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [ordem, setOrdem] = useState('1');
  const [icone, setIcone] = useState('');
  const [cor, setCor] = useState('');

  useEffect(() => {
    if (!usuario) return;
    let ativo = true;
    setCarregando(true);
    setErro(false);
    listarNiveis()
      .then((lista) => {
        if (ativo) setNiveis(lista);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar níveis administrativos:', erroConsulta);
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
    setDescricao('');
    setOrdem('1');
    setIcone('');
    setCor('');
  }

  async function salvar() {
    if (!titulo.trim()) {
      Alert.alert('Campo obrigatório', 'Informe o título do nível.');
      return;
    }
    const ordemNumero = Number(ordem);
    if (!Number.isInteger(ordemNumero) || ordemNumero < 1) {
      Alert.alert('Campo inválido', 'A ordem deve ser um inteiro maior que zero.');
      return;
    }
    try {
      const dados: Omit<Nivel, 'id'> = {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        ordem: ordemNumero,
      };
      if (icone.trim()) dados.icone = icone.trim();
      if (cor.trim()) dados.cor = cor.trim();
      if (editando) await atualizarNivel(editando, dados);
      else await adicionarNivel(dados);
      limparFormulario();
      setRecarregar((valor) => valor + 1);
      Alert.alert('Sucesso', 'Nível salvo.');
    } catch (erroSalvar) {
      Alert.alert('Erro', erroSalvar instanceof Error ? erroSalvar.message : 'Não foi possível salvar o nível.');
    }
  }

  if (!usuario) return null;

  return (
    <PaginaAdmin titulo="Gerenciar níveis" usuario={usuario}>
      <ScrollView>
        <Text style={estilosAdmin.tituloSecao}>{editando ? 'Editar nível' : 'Cadastrar nível'}</Text>
        <Input rotulo="Título" valor={titulo} aoMudar={setTitulo} placeholder="Ex.: Ritmos básicos" />
        <Input rotulo="Descrição" valor={descricao} aoMudar={setDescricao} placeholder="Descrição do nível" />
        <Input rotulo="Ordem" valor={ordem} aoMudar={setOrdem} placeholder="1" />
        <Input rotulo="Ícone (opcional)" valor={icone} aoMudar={setIcone} placeholder="Nome do ícone" />
        <Input rotulo="Cor (opcional)" valor={cor} aoMudar={setCor} placeholder="#5D6B3F" />
        <Button texto={editando ? 'SALVAR ALTERAÇÕES' : 'CADASTRAR NÍVEL'} aoClicar={() => void salvar()} />
        {editando ? <Button texto="CANCELAR EDIÇÃO" tipo="secundario" aoClicar={limparFormulario} /> : null}

        <Text style={[estilosAdmin.tituloSecao, { marginTop: 24 }]}>Níveis cadastrados</Text>
        {carregando ? (
          <ActivityIndicator size="large" color={colors.titulo} />
        ) : erro ? (
          <>
            <Text style={estilosAdmin.textoEstado}>Não foi possível carregar os níveis.</Text>
            <Button texto="TENTAR NOVAMENTE" tipo="secundario" aoClicar={() => setRecarregar((v) => v + 1)} />
          </>
        ) : niveis.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>Nenhum nível cadastrado.</Text>
        ) : (
          niveis.map((nivel) => (
            <RegistroAdmin
              key={nivel.id}
              titulo={`${nivel.ordem}. ${nivel.titulo}`}
              descricao={nivel.descricao}
              aoEditar={() => {
                setEditando(nivel.id ?? '');
                setTitulo(nivel.titulo);
                setDescricao(nivel.descricao);
                setOrdem(String(nivel.ordem));
                setIcone(nivel.icone ?? '');
                setCor(nivel.cor ?? '');
              }}
              aoRemover={() => {
                if (!nivel.id) return;
                confirmarRemocao(nivel.titulo, () => removerNivel(nivel.id ?? ''), () => setRecarregar((v) => v + 1));
              }}
            />
          ))
        )}
      </ScrollView>
    </PaginaAdmin>
  );
}
