import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Button, Input } from '../../componentes';
import { atualizarUsuarioAdmin, listarUsuarios } from '../../services/UsuarioService';
import { getUsuarioLogado, setUsuarioLogadoLocal } from '../../services/SessaoService';
import { TipoUsuario, Usuario } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';

export default function TelaAdminUsuarios() {
  const usuarioAdmin = useAdminGuard();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [recarregar, setRecarregar] = useState(0);
  const [busca, setBusca] = useState('');
  const [editandoId, setEditandoId] = useState('');
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState<TipoUsuario>('aluno');

  useEffect(() => {
    if (!usuarioAdmin) return;
    let ativo = true;
    setCarregando(true);
    setErro(false);
    listarUsuarios()
      .then((lista) => {
        if (ativo) setUsuarios(lista);
      })
      .catch((erroConsulta) => {
        console.error('Erro ao carregar usuários para administração:', erroConsulta);
        if (ativo) setErro(true);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [usuarioAdmin, recarregar]);

  const usuariosFiltrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase();
    if (!termo) return usuarios;
    return usuarios.filter((usuario) =>
      `${usuario.nome} ${usuario.email}`.toLocaleLowerCase().includes(termo)
    );
  }, [busca, usuarios]);

  function iniciarEdicao(usuario: Usuario) {
    if (!usuario.id) return;
    setEditandoId(usuario.id);
    setNome(usuario.nome);
    setTipo(usuario.tipo);
  }

  function cancelarEdicao() {
    setEditandoId('');
    setNome('');
    setTipo('aluno');
  }

  async function salvarEdicao() {
    const usuarioEditado = usuarios.find((item) => item.id === editandoId);
    if (!usuarioEditado) {
      Alert.alert('Usuário não encontrado', 'Atualize a lista e tente novamente.');
      return;
    }
    if (!nome.trim()) {
      Alert.alert('Campo obrigatório', 'O nome do usuário não pode ficar vazio.');
      return;
    }

    const estaEditandoPropriaConta = usuarioEditado.id === usuarioAdmin?.id;
    const tipoFinal = estaEditandoPropriaConta ? usuarioEditado.tipo : tipo;
    const outrosAdministradores = usuarios.filter(
      (item) => item.tipo === 'adm' && item.id !== usuarioEditado.id
    );
    if (usuarioEditado.tipo === 'adm' && tipoFinal !== 'adm' && outrosAdministradores.length === 0) {
      Alert.alert('Ação não permitida', 'É necessário manter pelo menos um administrador.');
      return;
    }

    try {
      const alterouTipo = usuarioEditado.tipo !== tipoFinal;
      await atualizarUsuarioAdmin(usuarioEditado.id ?? '', {
        nome: nome.trim(),
        tipo: tipoFinal,
      });
      const atualizado: Usuario = { ...usuarioEditado, nome: nome.trim(), tipo: tipoFinal };
      setUsuarios((lista) =>
        lista.map((item) => (item.id === atualizado.id ? atualizado : item))
      );
      if (estaEditandoPropriaConta) {
        const sessaoAtual = getUsuarioLogado();
        if (sessaoAtual) setUsuarioLogadoLocal({ ...sessaoAtual, nome: atualizado.nome });
      }
      cancelarEdicao();
      Alert.alert(
        'Sucesso',
        alterouTipo
          ? 'Usuário atualizado. A nova permissão será carregada quando ele iniciar uma nova sessão.'
          : 'Usuário atualizado.'
      );
    } catch (erroSalvar) {
      console.error('Erro ao atualizar usuário:', erroSalvar);
      Alert.alert(
        'Erro',
        erroSalvar instanceof Error ? erroSalvar.message : 'Não foi possível atualizar o usuário.'
      );
    }
  }

  if (!usuarioAdmin) return null;

  return (
    <PaginaAdmin titulo="Gerenciar usuários" usuario={usuarioAdmin}>
      <ScrollView>
        <Text style={estilosAdmin.tituloSecao}>Contas cadastradas</Text>
        <Input
          rotulo="Buscar por nome ou e-mail"
          valor={busca}
          aoMudar={setBusca}
          placeholder="Digite para filtrar"
        />

        {editandoId ? (
          <View style={estilosFormulario}>
            <Text style={estilosAdmin.tituloSecao}>Editar usuário</Text>
            <Input rotulo="Nome" valor={nome} aoMudar={setNome} placeholder="Nome" />
            <Text style={estilosAdmin.rotulo}>E-mail</Text>
            <Text style={estilosEmail}>
              {usuarios.find((item) => item.id === editandoId)?.email ?? ''}
            </Text>
            {editandoId === usuarioAdmin.id ? (
              <Text style={estilosAjuda}>Seu próprio tipo de acesso não pode ser alterado aqui.</Text>
            ) : (
              <>
                <Text style={estilosAdmin.rotulo}>Tipo de acesso</Text>
                <View style={estilosAdmin.opcoes}>
                  {([
                    ['aluno', 'Aluno'],
                    ['adm', 'Administrador'],
                  ] as [TipoUsuario, string][]).map(([valor, rotulo]) => (
                    <TouchableOpacity
                      key={valor}
                      style={[estilosAdmin.opcao, tipo === valor && estilosAdmin.opcaoAtiva]}
                      onPress={() => setTipo(valor)}
                    >
                      <Text style={estilosAdmin.textoOpcao}>{rotulo}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
            <Button texto="SALVAR ALTERAÇÕES" aoClicar={() => void salvarEdicao()} />
            <Button texto="CANCELAR" tipo="secundario" aoClicar={cancelarEdicao} />
          </View>
        ) : null}

        {carregando ? (
          <ActivityIndicator size="large" color={colors.titulo} />
        ) : erro ? (
          <>
            <Text style={estilosAdmin.textoEstado}>
              Não foi possível carregar os usuários. Verifique as permissões do Firestore e tente novamente.
            </Text>
            <Button texto="TENTAR NOVAMENTE" tipo="secundario" aoClicar={() => setRecarregar((v) => v + 1)} />
          </>
        ) : usuariosFiltrados.length === 0 ? (
          <Text style={estilosAdmin.textoEstado}>
            {usuarios.length === 0 ? 'Nenhum usuário cadastrado.' : 'Nenhum usuário corresponde à busca.'}
          </Text>
        ) : (
          usuariosFiltrados.map((usuario) => (
            <RegistroAdmin
              key={usuario.id}
              titulo={usuario.nome}
              descricao={`${usuario.email} • ${usuario.tipo === 'adm' ? 'Administrador' : 'Aluno'}`}
              aoEditar={() => iniciarEdicao(usuario)}
            />
          ))
        )}
      </ScrollView>
    </PaginaAdmin>
  );
}

const estilosFormulario = {
  backgroundColor: colors.cards,
  borderRadius: 12,
  padding: 12,
  marginBottom: 18,
} as const;

const estilosEmail = {
  color: colors.subTitulo,
  fontSize: 14,
  marginBottom: 12,
} as const;

const estilosAjuda = {
  color: colors.subTitulo,
  fontSize: 12,
  marginBottom: 8,
} as const;
