import { collection, doc, getDoc, getDocs, query, where, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { deleteUser } from 'firebase/auth';
import { db, auth } from './firebase';
import { Usuario } from '../types';
import { arrayUnion, increment, onSnapshot, runTransaction } from "firebase/firestore";
import { Usuario as UsuarioPerfil } from "../types";

const COLECAO = 'usuarios';

// RN003: Validação de email único no sistema
export async function verificarEmailJaCadastrado(email: string): Promise<boolean> {
  const emailNormalizado = email.trim().toLowerCase();
  const q = query(collection(db, COLECAO), where('email', '==', emailNormalizado));
  const snapshot = await getDocs(q);
  return !snapshot.empty;
}

// O id é o uid que o Firebase Auth gerou para esse usuário
export async function cadastrarUsuario(
  id: string,
  dados: { nome: string; email: string }
): Promise<Usuario> {
  const emailNormalizado = dados.email.trim().toLowerCase();
  const ref = doc(collection(db, COLECAO), id);
  const novoPerfil: Usuario = {
    id,
    // id_usuario: id,
    nome: dados.nome.trim(),
    email: emailNormalizado,
    tipo: 'aluno',
    pontuacao: 0,
    nivel_atual: 1,
    topicos_concluidos: [],
    exercicios_concluidos: [],
    musicas_desbloqueadas: [],
    missoes_concluidas: [],
  };
  await setDoc(ref, novoPerfil);
  return novoPerfil;
}

export async function buscarUsuarioPorId(id: string): Promise<Usuario | undefined> {
  const ref = doc(db, COLECAO, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return undefined;
  return { id: snapshot.id, ...snapshot.data() } as Usuario;
}

export async function listarUsuarios(): Promise<Usuario[]> {
  const snapshot = await getDocs(collection(db, COLECAO));
  return snapshot.docs.map((documento) => ({
    ...(documento.data() as Omit<Usuario, 'id'>),
    id: documento.id,
  }));
}

export async function atualizarUsuarioAdmin(
  id: string,
  dados: Partial<Pick<Usuario, 'nome' | 'tipo'>>
): Promise<void> {
  await updateDoc(doc(db, COLECAO, id), dados);
}

export async function atualizarUsuario(
  id: string,
  dados: Partial<Omit<Usuario, 'id' | 'tipo'>>
): Promise<void> {
  const ref = doc(db, COLECAO, id);
  await updateDoc(ref, dados);
}

// RN017: Exclusão da Conta - remover permanentemente o cadastro e registros do sistema
export async function excluirContaUsuario(id: string): Promise<void> {
  const ref = doc(db, COLECAO, id);
  try {
    await deleteDoc(ref);
  } catch (err) {
    console.warn('Erro ao deletar documento do Firestore:', err);
  }
  if (auth.currentUser) {
    try {
      await deleteUser(auth.currentUser);
    } catch (errAuth) {
      console.warn('Erro ao deletar usuário do Auth:', errAuth);
    }
  }
}

// ─── PERFIL DO ALUNO E PROGRESSO ─────────────────────────────────────────────

// Inicializa ou busca o perfil de um usuário
export async function obterOuCriarPerfil(
  userId: string,
  nomePadrao: string = "Aluno de Cavaquinho",
  emailPadrao: string = ""
): Promise<UsuarioPerfil> {
  const ref = doc(db, COLECAO, userId);
  const snapshot = await getDoc(ref);

  if (snapshot.exists()) {
    return { id: snapshot.id, ...(snapshot.data() as Omit<UsuarioPerfil, "id">) };
  }

  const novoPerfil: Omit<UsuarioPerfil, "id"> = {
    nome: nomePadrao,
    email: emailPadrao,
    tipo: 'aluno',
    pontuacao: 0,
    nivel_atual: 1,
    topicos_concluidos: [],
    exercicios_concluidos: [],
    musicas_desbloqueadas: [],
    missoes_concluidas: [],
  };

  await setDoc(ref, novoPerfil);
  return { id: userId, ...novoPerfil };
}

// Sincroniza o perfil do aluno em tempo real
export function sincronizarPerfil(
  userId: string,
  callback: (perfil: UsuarioPerfil | null) => void,
  onError?: (erro: any) => void
) {
  const ref = doc(db, COLECAO, userId);

  return onSnapshot(
    ref,
    (snapshot) => {
      if (snapshot.exists()) {
        callback({ id: snapshot.id, ...(snapshot.data() as Omit<UsuarioPerfil, "id">) });
      } else {
        callback(null);
      }
    },
    (erro) => {
      console.error("Erro na sincronização do perfil:", erro);
      if (onError) onError(erro);
    }
  );
}

// Concluir um tópico e somar pontos de experiência (XP)
export async function concluirTopico(
  userId: string,
  topicoId: string,
  pontosGanhos: number = 10
): Promise<void> {
  const ref = doc(db, COLECAO, userId);
  await updateDoc(ref, {
    topicos_concluidos: arrayUnion(topicoId),
    pontuacao: increment(pontosGanhos),
  });
}

// Concluir um exercício e somar pontos
export async function concluirExercicio(
  userId: string,
  exercicioId: string,
  pontosGanhos: number
): Promise<{ jaConcluido: boolean; pontuacao: number }> {
  if (!Number.isInteger(pontosGanhos) || pontosGanhos < 0) {
    throw new Error('A pontuação do exercício deve ser um inteiro não negativo.');
  }

  const ref = doc(db, COLECAO, userId);
  return runTransaction(db, async (transacao) => {
    const snapshot = await transacao.get(ref);
    if (!snapshot.exists()) {
      throw new Error('Perfil do usuário não encontrado.');
    }

    const dados = snapshot.data();
    const exerciciosConcluidos: string[] = Array.isArray(dados.exercicios_concluidos)
      ? dados.exercicios_concluidos
      : [];
    const pontuacaoAtual = typeof dados.pontuacao === 'number' ? dados.pontuacao : 0;

    if (exerciciosConcluidos.includes(exercicioId)) {
      return { jaConcluido: true, pontuacao: pontuacaoAtual };
    }

    const novaPontuacao = pontuacaoAtual + pontosGanhos;
    transacao.update(ref, {
      exercicios_concluidos: arrayUnion(exercicioId),
      pontuacao: novaPontuacao,
    });

    return { jaConcluido: false, pontuacao: novaPontuacao };
  });
}

// Desbloquear uma música do repertório
export async function desbloquearMusica(userId: string, musicaId: string): Promise<void> {
  const ref = doc(db, COLECAO, userId);
  await updateDoc(ref, {
    musicas_desbloqueadas: arrayUnion(musicaId),
  });
}

// Concluir e resgatar recompensa de uma missão
export async function resgatarMissao(
  userId: string,
  missaoId: string,
  pontos: number
): Promise<void> {
  const ref = doc(db, COLECAO, userId);
  await updateDoc(ref, {
    missoes_concluidas: arrayUnion(missaoId),
    pontuacao: increment(pontos),
  });
}
