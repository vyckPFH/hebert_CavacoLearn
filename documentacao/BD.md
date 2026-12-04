```mermaid
classDiagram
    direction TB

    class Niveis {
        +String id (PK) 
        +String titulo
        +String descricao
        +Number ordem
        +String icone
        +String cor
    }

    class Topicos {
        +String id (PK)
        +String nivelId (FK)
        +String titulo
        +Number ordem
        +Array blocos <!-- um ARRY de MAP's -->
    }

    class Exercicios {
        +String id (PK)
        +String nivelId (FK)
        +String titulo
        +Number ordem
        +Number pontosRecompensa
        +Array blocos <!-- um ARRY de MAP's -->
    }

    class Musicas {
        +String id (PK)
        +String titulo
        +String artista
        +String tom
        +String dificuldade
        +Number pontuacaoDesbloqueio
        +Array blocos <!-- um ARRY de MAP's -->
    }

    class Missoes {
        +String id (PK)
        +String titulo
        +String descricao
        +Number pontosRecompensa
        +String tipo (concluir_topico | concluir_exercicio | desbloquear_musica)
        +Number meta
        +String alvoId (opcional)
    }


    class Usuarios {
        +String id_usuario (PK)
        +String nome
        +String email
        +String tipo
        +Number pontuacao
        +Number nivel_atual
        +Array~String~ topicos_concluidos
        +Array~String~ exercicios_concluidos
        +Array~String~ musicas_desbloqueadas
        +Array~String~ missoes_concluidas
    }

    Niveis "1" --> "*" Topicos : possui
    Niveis "1" --> "*" Exercicios : possui
    Usuarios ..> Topicos : conclui
    Usuarios ..> Exercicios : conclui
    Usuarios ..> Musicas : desbloqueia
    Usuarios ..> Missoes : resgata
```

Os documentos de `niveis` precisam ter `ordem` numérica: a consulta usa `orderBy("ordem")`, que não retorna documentos sem esse campo. Em `missoes`, `meta` é a quantidade exigida; se `alvoId` identificar um tópico, exercício ou música específico, use `meta: 1`.