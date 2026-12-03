export type TipoBloco = 
  | 'texto' 
  | 'diagrama_acorde' 
  | 'audio' 
  | 'video' 
  | 'cifra' 
  | 'enunciado';

// Bloco de conteúdo dinâmico (renderização dinâmica sem alterar o código do app)
export type BlocoConteudo = {
  id?: string;
  ordem: number;
  tipo: TipoBloco;
  configuracao: {
    texto?: string;
    acorde?: string;
    cordas?: number[]; // [corda4, corda3, corda2, corda1]
    dedos?: number[];
    url?: string; // precisa de uma URL válida (publica) para o arquivo de áudio ou vídeo que venha de uma fonte externa ex: YouTube, Vimeo, etc.
    bpm?: number;
    pergunta?: string;
    opcoes?: string[];
    respostaCorreta?: number;
    acordesUtilizados?: string[];
    conteudoCifra?: string;
    [key: string]: any;
  };
}
