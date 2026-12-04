import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { Missao } from '../types';

const COLECAO = 'missoes';

export async function listarMissoes(): Promise<Missao[]> {
  const snapshot = await getDocs(collection(db, COLECAO));
  return snapshot.docs.map((documento) => {
    const dados = documento.data();
    if (typeof dados.meta !== 'number' || !Number.isInteger(dados.meta) || dados.meta <= 0) {
      throw new Error(`A missão ${documento.id} precisa ter uma meta inteira maior que zero.`);
    }
    return {
      id: documento.id,
      ...(dados as Omit<Missao, 'id'>),
    };
  });
}

export async function adicionarMissao(dados: Omit<Missao, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, COLECAO), dados);
  return ref.id;
}

export async function atualizarMissao(id: string, dados: Partial<Missao>): Promise<void> {
  await updateDoc(doc(db, COLECAO, id), dados);
}

export async function removerMissao(id: string): Promise<void> {
  await deleteDoc(doc(db, COLECAO, id));
}
