import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { getUsuarioLogado } from '../../services/SessaoService';
import { Usuario } from '../../types';

export function useAdminGuard(): Usuario | null {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useFocusEffect(
    useCallback(() => {
      const usuarioAtual = getUsuarioLogado();
      if (!usuarioAtual) {
        router.replace('/');
        setUsuario(null);
        return;
      }
      if (usuarioAtual.tipo !== 'adm') {
        router.replace('/inicio');
        setUsuario(null);
        return;
      }
      setUsuario({ ...usuarioAtual });
    }, [])
  );

  return usuario;
}
