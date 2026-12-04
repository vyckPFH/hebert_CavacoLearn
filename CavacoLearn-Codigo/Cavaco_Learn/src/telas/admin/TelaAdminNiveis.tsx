import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, IconeNivel, Input, OPCOES_ICONE_NIVEL } from '../../componentes';
import { adicionarNivel, atualizarNivel, listarNiveis, removerNivel } from '../../services/niveis';
import { Nivel } from '../../types';
import { colors } from '../../theme';
import { estilosAdmin, PaginaAdmin, RegistroAdmin, confirmarRemocao } from '../../componentes/PainelAdministrativo/ComponentesAdmin';
import { useAdminGuard } from './useAdminGuard';
import { ehCorHexadecimal } from '../../utils/cores';

const CORES_NIVEL = [
  { rotulo: 'Verde escuro', valor: colors.logo },
  { rotulo: 'Verde claro', valor: colors.titulo },
  { rotulo: 'Verde médio', valor: colors.subTitulo },
  { rotulo: 'Destaque', valor: colors.textoDestaque },
  { rotulo: 'Concluído', valor: colors.tagConcluido },
];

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
    if (cor.trim() && !ehCorHexadecimal(cor)) {
      Alert.alert('Cor inválida', 'Informe uma cor hexadecimal no formato #RRGGBB.');
      return;
    }
    try {
      const dados: Omit<Nivel, 'id'> = {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        ordem: ordemNumero,
        icone: icone || '',
        cor: cor.trim(),
      };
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
        <Text style={estilosAdmin.rotulo}>Ícone (opcional)</Text>
        <View style={estilosAdmin.opcoes}>
          <TouchableOpacity
            style={[estilosAdmin.opcao, estilosSeletores.opcao, !icone && estilosAdmin.opcaoAtiva]}
            onPress={() => setIcone('')}
            accessibilityRole="button"
            accessibilityState={{ selected: !icone }}
          >
            <Text style={estilosAdmin.textoOpcao}>Nenhum</Text>
          </TouchableOpacity>
          {OPCOES_ICONE_NIVEL.map((opcao) => (
            <TouchableOpacity
              key={opcao.valor}
              style={[
                estilosAdmin.opcao,
                estilosSeletores.opcao,
                icone === opcao.valor && estilosAdmin.opcaoAtiva,
              ]}
              onPress={() => setIcone(opcao.valor)}
              accessibilityRole="button"
              accessibilityState={{ selected: icone === opcao.valor }}
            >
              <IconeNivel nome={opcao.valor} tamanho={16} />
              <Text style={estilosAdmin.textoOpcao}>{opcao.rotulo}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={estilosAdmin.rotulo}>Cor de destaque (opcional)</Text>
        <View style={estilosAdmin.opcoes}>
          <TouchableOpacity
            style={[estilosAdmin.opcao, estilosSeletores.opcao, !cor && estilosAdmin.opcaoAtiva]}
            onPress={() => setCor('')}
            accessibilityRole="button"
            accessibilityState={{ selected: !cor }}
          >
            <Text style={estilosAdmin.textoOpcao}>Padrão</Text>
          </TouchableOpacity>
          {CORES_NIVEL.map((opcao) => (
            <TouchableOpacity
              key={opcao.valor}
              style={[
                estilosAdmin.opcao,
                estilosSeletores.opcao,
                cor.toUpperCase() === opcao.valor.toUpperCase() && estilosAdmin.opcaoAtiva,
              ]}
              onPress={() => setCor(opcao.valor)}
              accessibilityRole="button"
              accessibilityLabel={`Usar cor ${opcao.rotulo}`}
              accessibilityState={{ selected: cor.toUpperCase() === opcao.valor.toUpperCase() }}
            >
              <View
                style={[estilosSeletores.amostraCor, { backgroundColor: opcao.valor }]}
              />
              <Text style={estilosAdmin.textoOpcao}>{opcao.rotulo}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Input
          rotulo="Cor personalizada em hexadecimal"
          valor={cor}
          aoMudar={setCor}
          placeholder="#A8C590"
          erro={cor && !ehCorHexadecimal(cor) ? 'Use o formato #RRGGBB.' : undefined}
        />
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
                setIcone(
                  OPCOES_ICONE_NIVEL.some((opcao) => opcao.valor === nivel.icone)
                    ? nivel.icone ?? ''
                    : ''
                );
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

const estilosSeletores = StyleSheet.create({
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  amostraCor: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});
