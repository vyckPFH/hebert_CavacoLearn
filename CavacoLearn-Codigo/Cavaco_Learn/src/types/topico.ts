import { BlocoConteudo } from "./bloco";

// 2. Tópico (Aula didática composta por blocos de conteúdo)
export type Topico = {
  id?: string;
  nivelId: string; // Relacionamento com Nível (adm seleciona pelo picker)
  titulo: string; 
  ordem: number;
  blocos?: BlocoConteudo[];
}

  // audioUrl?: string;
  // conteudo?: string; // Para compatibilidade rápida
