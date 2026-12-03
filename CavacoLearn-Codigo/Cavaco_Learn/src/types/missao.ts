export type TipoMissao = 'concluir_topico' | 'concluir_exercicio' | 'desbloquear_musica';

// 6. Missão (Desafio gamificado)
export type Missao = {
  id?: string;
  titulo: string;
  descricao: string;
  pontosRecompensa: number;
  tipo: TipoMissao; 
  meta: number; // quantidade de vezes que o usuário precisa realizar a ação para concluir a missão
  alvoId?: string; // id do alvo da missão (ex: id do tópico, id do exercício ou id da música)
}
