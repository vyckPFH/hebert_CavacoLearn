import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Calistoga_400Regular } from '@expo-google-fonts/calistoga';
import { useFonts } from 'expo-font';
import { observarSessao } from '../src/services/SessaoService';
import { colors, typography } from '../src/theme';

export default function Layout() {
  const [carregandoSessao, setCarregandoSessao] = useState(true);
  const [fontesCarregadas, erroFonte] = useFonts({
    Calistoga: Calistoga_400Regular,
  });

  useEffect(() => {
    const cancelarObservador = observarSessao(() => setCarregandoSessao(false));
    return cancelarObservador;
  }, []);

  if (erroFonte) {
    throw erroFonte;
  }

  // Enquanto o Firebase Auth ainda não respondeu se existe uma sessão
  // persistida, nenhuma tela é montada (mesmo padrão do projeto de exemplo).
  if (carregandoSessao || !fontesCarregadas) {
    return (
      <View style={estilos.telaCarregando}>
        <ActivityIndicator size="large" color={colors.titulo} />
        <Text style={estilos.textoCarregando}>Carregando CavacoLearn...</Text>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Login' }} />
      <Stack.Screen name="cadastro" options={{ title: 'Cadastro' }} />
      <Stack.Screen name="inicio" options={{ title: 'Início' }} />
      <Stack.Screen name="painelAdm" options={{ title: 'Painel Administrativo' }} />
      <Stack.Screen name="admin/niveis" options={{ title: 'Gerenciar níveis' }} />
      <Stack.Screen name="admin/topicos" options={{ title: 'Gerenciar tópicos' }} />
      <Stack.Screen name="admin/exercicios" options={{ title: 'Gerenciar exercícios' }} />
      <Stack.Screen name="admin/musicas" options={{ title: 'Gerenciar músicas' }} />
      <Stack.Screen name="admin/missoes" options={{ title: 'Gerenciar missões' }} />
      <Stack.Screen name="admin/usuarios" options={{ title: 'Gerenciar usuários' }} />
      <Stack.Screen name="niveis" options={{ title: 'Níveis' }} />
      <Stack.Screen name="nivel/[id]" options={{ title: 'Aulas' }} />
      <Stack.Screen name="conteudo/[tipo]/[id]" options={{ title: 'Conteúdo' }} />
      <Stack.Screen name="missoes" options={{ title: 'Missões' }} />
      <Stack.Screen name="musicas" options={{ title: 'Músicas' }} />
      <Stack.Screen name="perfil" options={{ title: 'Perfil' }} />
    </Stack>
  );
}

const estilos = StyleSheet.create({
  telaCarregando: {
    flex: 1,
    backgroundColor: colors.fundo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCarregando: {
    color: colors.titulo,
    fontFamily: typography.fontFamily.primary,
    fontSize: typography.fontSize.heading,
    marginTop: 16,
  },
});
