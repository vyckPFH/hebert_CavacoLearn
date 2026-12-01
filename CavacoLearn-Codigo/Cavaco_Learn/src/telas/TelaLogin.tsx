import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Cabecalho, Input, Button, CavaquinhoIcone } from '../componentes';
import { auth } from '../services/firebase';
import { carregarUsuarioLogado, getUsuarioLogado, setUsuarioLogadoLocal } from '../services/SessaoService';
import { colors, radius, typography } from '../theme';

export default function TelaLogin() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagemErro, setMensagemErro] = useState('');

  // Se já existe usuário logado (sessão restaurada pelo _layout), redireciona para /inicio
  useFocusEffect(
    useCallback(() => {
      if (getUsuarioLogado()) {
        router.replace('/inicio');
      }
    }, [])
  );

  async function aoEntrar() {
    if (!email.trim() || !senha.trim()) {
      setMensagemErro('Preencha seu email e senha.');
      return;
    }

    setCarregando(true);
    setMensagemErro('');
    try {
      const credencial = await signInWithEmailAndPassword(auth, email.trim(), senha);
      await carregarUsuarioLogado(credencial.user.uid);
      router.replace('/inicio');
    } catch (erro: any) {
      console.warn('Erro ao autenticar no Firebase:', erro);
      const codigo = erro?.code || '';

      if (codigo === 'auth/invalid-credential' || codigo === 'auth/user-not-found') {
        setMensagemErro('Conta não encontrada ou senha incorreta. Cadastre-se abaixo se ainda não tiver conta.');
      } else if (codigo === 'auth/wrong-password') {
        setMensagemErro('Senha incorreta. Verifique e tente novamente.');
      } else if (codigo === 'auth/operation-not-allowed') {
        setMensagemErro('O provedor E-mail/Senha não está ativado no Firebase Console.');
      } else {
        setMensagemErro('Não foi possível entrar. Verifique os dados ou entre como teste abaixo.');
      }
    } finally {
      setCarregando(false);
    }
  }

  // function entrarComoTeste() {
  //   setUsuarioLogadoLocal({
  //     id: 'usuario_teste',
  //     // id_usuario: 'usuario_teste',
  //     nome: 'Nick',
  //     email: email.trim() || 'nick@cavacolearn.com',
  //     tipo: 'aluno',
  //     pontuacao: 3890,
  //     nivel_atual: 1,
  //     topicos_concluidos: [],
  //     exercicios_concluidos: [],
  //     musicas_desbloqueadas: [],
  //     missoes_concluidas: [],
  //   });
  //   router.replace('/inicio');
  // }

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Cabecalho
        titulo="CavacoLearn"
        subtitulo="Acesse sua conta para estudar"
      />

      <View style={estilos.formulario}>
        <View style={estilos.logoSimbolo}>
          <CavaquinhoIcone tamanho={48} />
        </View>

        <Input
          rotulo="Email"
          valor={email}
          aoMudar={(texto) => {
            setEmail(texto);
            if (mensagemErro) setMensagemErro('');
          }}
          placeholder="seu@email.com"
          tecladoEmail
        />

        <Input
          rotulo="Senha"
          valor={senha}
          aoMudar={(texto) => {
            setSenha(texto);
            if (mensagemErro) setMensagemErro('');
          }}
          placeholder="Digite sua senha"
          seguro
        />

        {mensagemErro ? (
          <View style={estilos.caixaErro}>
            <Text style={estilos.textoErro}>{mensagemErro}</Text>
          </View>
        ) : null}

        <Button
          texto={carregando ? 'ENTRANDO...' : 'ENTRAR'}
          aoClicar={aoEntrar}
          desabilitado={carregando}
        />

        {/* Opção para teste caso o banco/auth ainda não tenha o usuário cadastrado
        <TouchableOpacity
          style={estilos.botaoTeste}
          onPress={entrarComoTeste}
          activeOpacity={0.7}
        >
          <Text style={estilos.textoBotaoTeste}>Entrar como Aluno (Teste)</Text>
        </TouchableOpacity> */}

        <TouchableOpacity
          style={estilos.linkContainer}
          onPress={() => router.push('/cadastro')}
          activeOpacity={0.7}
        >
          <Text style={estilos.link}>Não tem conta? Cadastre-se</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.fundo,
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  formulario: {
    padding: 24,
    width: '100%',
    backgroundColor: colors.cards,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.cards,
    marginTop: 16,
  },
  logoSimbolo: {
    width: 68,
    height: 68,
    borderRadius: radius.pill,
    backgroundColor: colors.logo,
    borderWidth: 1.5,
    borderColor: colors.cards,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  caixaErro: {
    backgroundColor: colors.logoutFundo,
    borderColor: colors.logoutBordas,
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: 10,
    marginBottom: 14,
  },
  textoErro: {
    color: colors.logoutTexto,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.caption,
    textAlign: 'center',
  },
  botaoTeste: {
    marginTop: 12,
    backgroundColor: colors.botoes,
    borderWidth: 1.5,
    borderColor: colors.cards,
    borderRadius: radius.xl,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotaoTeste: {
    color: colors.textoDestaque,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
  },
  linkContainer: {
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 6,
  },
  link: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.bodySmall,
  },
});
