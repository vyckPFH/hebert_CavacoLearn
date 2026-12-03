import { BlocoConteudo } from "./bloco";

export type DificuldadeMusica = 'iniciante' | 'intermediario' | 'avancado';

// 4. Música (Repertório prático com sistema de pontuação para desbloqueio)
export type Musica = {
  id?: string;
  titulo: string;
  artista: string;
  tom: string;
  dificuldade?: DificuldadeMusica; //para informar o usuario e futuro sistema de perquisa
  pontuacaoDesbloqueio: number; // pontuação que o usuario tem que ter na conta para poder estudar essa musica
  blocos?: BlocoConteudo[];
}
  // cifra?: string;
  // audioUrl?: string;