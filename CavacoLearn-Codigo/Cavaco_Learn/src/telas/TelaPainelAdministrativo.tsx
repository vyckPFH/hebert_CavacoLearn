import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Cabecalho, CavaquinhoIcone } from '../componentes';
import { getUsuarioLogado } from '../services/SessaoService';
import { Usuario } from '../types';
import { colors, radius, typography } from '../theme';

const secoes = [
  { titulo: 'Níveis', descricao: 'Cadastre e organize os níveis do curso.', rota: '/admin/niveis' },
  { titulo: 'Tópicos', descricao: 'Gerencie as aulas vinculadas aos níveis.', rota: '/admin/topicos' },
  { titulo: 'Exercícios', descricao: 'Crie e organize exercícios por nível.', rota: '/admin/exercicios' },
  { titulo: 'Músicas', descricao: 'Mantenha o repertório e os dados das músicas.', rota: '/admin/musicas' },
  { titulo: 'Missões', descricao: 'Configure desafios e suas recompensas.', rota: '/admin/missoes' },
  { titulo: 'Usuários', descricao: 'Gerencie nomes e permissões de acesso.', rota: '/admin/usuarios' },
] as const;

export default function TelaPainelAdministrativo() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => getUsuarioLogado());

  useFocusEffect(
    useCallback(() => {
      const usuarioAtual = getUsuarioLogado();
      if (!usuarioAtual) {
        router.replace('/');
        return;
      }
      if (usuarioAtual.tipo !== 'adm') {
        router.replace('/inicio');
        return;
      }
      setUsuario({ ...usuarioAtual });
    }, [])
  );

  if (usuario?.tipo !== 'adm') return null;

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo="Painel Administrativo"
        subtitulo={`Olá, ${usuario?.nome ?? ''} !`}
        aoVoltar={() => router.replace('/inicio')}
      />
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.painel}>
          <View style={estilos.logo}>
            <CavaquinhoIcone tamanho={84} />
          </View>
          <Text style={estilos.tituloSecao}>Gerenciar conteúdo</Text>
          {secoes.map((secao) => (
            <TouchableOpacity
              key={secao.rota}
              style={estilos.botaoSecao}
              onPress={() => router.push(secao.rota)}
              activeOpacity={0.75}
            >
              <Text style={estilos.tituloBotao}>{secao.titulo}</Text>
              <Text style={estilos.descricaoBotao}>{secao.descricao}</Text>
            </TouchableOpacity>
          ))}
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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 30,
  },
  painel: {
    width: '100%',
    backgroundColor: colors.cards,
    borderRadius: radius.lg,
    padding: 16,
  },
  logo: {
    alignItems: 'center',
    marginBottom: 12,
  },
  tituloSecao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.subheadingLarge,
    marginBottom: 10,
    textAlign: 'center',
  },
  botaoSecao: {
    width: '100%',
    backgroundColor: colors.botoes,
    borderWidth: 2,
    borderColor: colors.cards,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  tituloBotao: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.button,
  },
  descricaoBotao: {
    color: colors.subTitulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.small,
    marginTop: 3,
  },
});
