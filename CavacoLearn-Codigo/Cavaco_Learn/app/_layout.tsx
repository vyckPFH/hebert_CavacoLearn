import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { observarSessao } from '../src/services/SessaoService';

export default function Layout() {
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  useEffect(() => {
    const cancelarObservador = observarSessao(() => setCarregandoSessao(false));
    return cancelarObservador;
  }, []);

  // Enquanto o Firebase Auth ainda não respondeu se existe uma sessão
  // persistida, nenhuma tela é montada (mesmo padrão do projeto de exemplo).
  if (carregandoSessao) {
    return (
      <View style={estilos.telaCarregando}>
        <ActivityIndicator size="large" color="#A8C590" />
        <Text style={estilos.textoCarregando}>Carregando CavacoLearn...</Text>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Login' }} />
      <Stack.Screen name="cadastro" options={{ title: 'Cadastro' }} />
      <Stack.Screen name="inicio" options={{ title: 'Início' }} />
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
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh' as any,
  },
  textoCarregando: {
    color: '#A8C590',
    fontFamily: 'Calistoga',
    fontSize: 20,
    marginTop: 16,
  },
});
