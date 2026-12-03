// 5. Perfil do Estudante (Gamificação, pontuação e progresso)
export type TipoUsuario = 'aluno' | 'adm';

export type Usuario = {
  id?: string; // === id_usuario === id do fireauth
  nome: string; 
  email: string;
  tipo: TipoUsuario;
  pontuacao: number;
  nivel_atual?: number; // "Nível" atual desta conta no curso -> futuramente recompensas ou funcionalidades podem ser desbloqueadas com base no nível do usuário
  topicos_concluidos: string[]; 
  exercicios_concluidos: string[];
  musicas_desbloqueadas: string[];
  missoes_concluidas?: string[];
}
