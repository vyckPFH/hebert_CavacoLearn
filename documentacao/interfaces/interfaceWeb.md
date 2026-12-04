# Interface do Painel Web

## 1. Introdução
*Descrição da interface e da identidade visual do painel administrativo: paleta de 
cores, tipografia (fontes), componentes gráficos e diretrizes gerais de UI.*

* O painel usa componentes reutilizáveis e padrões visuais derivados da interface do aplicativo do aluno, adaptados às necessidades de gerenciamento de conteúdo.

As telas administrativas são rotas Web do mesmo projeto Expo/React Native do aplicativo, e não um sistema ou projeto independente. Esta documentação contém diretrizes de interface; os itens marcados como especificação não significam que já estejam implementados.

### Descrição geral
O painel administrativo é a experiência administrativa do CavacoLearn, acessada pelo navegador e destinada ao usuário administrador. Por meio dele, o administrador pode cadastrar, visualizar, editar e excluir níveis, tópicos, exercícios, músicas, missões e usuários, sem alterar o código-fonte do app. A ordenação de tópicos e exercícios é informada individualmente em seus formulários; a interface atual não oferece uma lista única para reordenar conjuntamente esses dois tipos.

A identidade visual do painel mantém a paleta e a tipografia do aplicativo. A tela principal administrativa também apresenta o ícone de cavaquinho; as telas de gerenciamento concentram-se em formulários, listas e botões de ação.

A autenticação é compartilhada com o aplicativo: o usuário entra com email e senha e, se seu perfil for administrativo, pode acessar o painel. A tela principal do painel apresenta acesso direto ao gerenciamento de Níveis, Tópicos, Exercícios, Músicas, Missões e Usuários.

As telas administrativas usam cabeçalho com o título da tela, identificação do administrador, fundo escuro e conteúdo organizado em formulários e listagens. Nos registros, as ações disponíveis são Editar e Remover. Conteúdos de tópicos, exercícios e músicas podem usar o editor de blocos descrito na seção 13.7.

### Estado da implementação

Os formulários de tópico, exercício e música usam um editor que permite criar, editar e ordenar blocos de texto, enunciado, cifra e diagrama de acorde. Imagem, áudio, vídeo e link não podem ser criados pelo editor atual. Blocos de tipos já existentes fora dos editáveis são preservados nos registros, mas não podem ser alterados por esse editor.

Os relacionamentos de tópicos e exercícios com níveis são selecionados em campos de seleção. O seletor de alvo da missão apresenta opções relacionadas ao tipo de missão. A escolha de relação não é feita por edição direta de mapa ou JSON.

### Diretrizes gerais de UI
* Manter consistência visual com o aplicativo (paleta e tipografia) e entre as diferentes telas do painel;
  
* Utilizar o mesmo padrão de tela para todas as áreas de gerenciamento (formulário no topo, lista abaixo);
  
* Utilizar componentes reutilizáveis para manter a organização da interface;
  
* Identificar claramente as ações que alteram dados e tornar a remoção visualmente distinta das demais;
  
* Exigir confirmação antes de qualquer exclusão;
  
* Dar retorno imediato a toda ação do administrador (sucesso, erro, carregamento);
  
* Especificação: permitir a evolução para novos tipos de bloco, respeitando a ordem cadastrada; os tipos multimídia ainda não estão disponíveis no editor atual;
  
* Manter a estrutura da interface compatível com a inclusão de novos tipos de bloco, sem reformulação das telas.

---

## 2. Princípios do design

A interface do painel web segue os seguintes princípios:

1. **Simplicidade**
2. **Consistência com o aplicativo**
3. **Reutilização**
4. **Clareza das ações disponíveis**
5. **Segurança em ações destrutivas**
6. **Feedback ao administrador**
7. **Eficiência no cadastro de conteúdo**
8. **Conteúdo dinâmico (blocos ordenados)**
9. **Interface preparada para evolução**

---

## 3. Público e contexto de uso
   
O painel é destinado ao administrador do sistema, que cadastra e mantém o conteúdo do curso. Ele utiliza o painel em um navegador de computador, em sessões de trabalho, e não necessariamente possui conhecimento técnico de programação. Por isso, a interface evita termos técnicos (como JSON ou configuração) e apresenta os blocos de conteúdo por meio de campos simples. A experiência busca responder facilmente às perguntas:

- Onde estou?
- O que posso gerenciar?
- O que já está cadastrado?
- O que acontece se eu clicar neste botão?
- Minha alteração foi salva?
- Em que ordem o aluno verá estes itens?
- Por que não consigo excluir este item?

---

## 4. Identidade visual

O visual escolhido é o mesmo do aplicativo: escuro, utilizando tons de verde como cor principal. A paleta e a tipografia são compartilhadas; a tela principal administrativa também apresenta o ícone de cavaquinho.

Evitamos:
- imagens ou texturas de fundo;
- elementos decorativos que disputem atenção com os formulários;
- muitos elementos luminosos;
- excesso de cores;
- animações e/ou elementos que distraiam o administrador.

---

## 5. Tema

Tons escuros e apagados de verde, com verde levemente mais claro para detalhes. O fundo principal das telas utiliza a cor preta, enquanto o cabeçalho, os cards, os botões e os blocos de conteúdo apresentam tonalidades esverdeadas levemente mais claras, destacando-os melhor para o usuário. Os textos utilizam tonalidades claras e esverdeadas, criando contraste com o fundo escuro.

Padrão: tons escuros e dessaturados de verde, com detalhes em verde mais claro.

### Fundo principal

```text
#000000
```

### Painel ou Cards flutuantes

```text
#3D4933
```

### Interior dos botões

```text
#282E23
```

### Traçado das bordas (botões, cards, icons)

```text
#3D4933
```

---

## 6. Paleta de cores completa
A paleta é a mesma do aplicativo, porém os usos foram redefinidos para o contexto web.

| Nome | Cor | Uso |
|---|---|---|
| fundo | #000000 | Fundo principal |
| cards | #3D4933 | Painéis principais (Cabeçalho, cards, blocos do editor de conteúdo, faixa de título de seção e janela de confirmação) |
| botoes | #282E23 | Preenchimento de botões e componentes |
| bordas | #3D4933 | Traçado/bordas dos componentes "flutuantes" (cards, botões) |
| titulo | #A8C590 | Texto principal (títulos, nomes dos botões, conteúdos) |
| subTitulo | #7C926A | Texto secundário do app (subtítulos, informações breves, dados do usuário, informações complementares dos itens e textos de apoio) |
| campoInput | #43483E | Fundo do campo de preenchimento |
| placeholder | #7C926A | Texto dentro dos campos de input |
| bordaInput | #596A4C | Traçado/bordas dos campos de input |
| destructive | #531112 | Preenchimento de ações destrutivas, como Remover |
| destructiveBordas | #811F20 | Traçado/bordas dos botões destrutivos |
| destructiveTexto | #C93032 | Texto dos botões destrutivos e das mensagens de erro |
| icons | #A8C590 | Preenchimento/cor dos icons "voltar" |

---

## 7. Tipografia

### Fonte principal

#### Calistoga

A mesma fonte do aplicativo, utilizada em todos os textos do painel, por exemplo:
- título do cabeçalho;
- títulos de seção;
- rótulos dos campos;
- nomes dos botões;
- descrição dos itens das listas;
- mensagens de estado, de erro e de confirmação.

---

## 8. Espaçamento

Os valores abaixo são referências visuais para a versão Web. Como as telas são implementadas com React Native/Expo, não correspondem necessariamente a unidades CSS em `rem` no código.

```ts
xs: 4,       // 0.25rem
sm: 8,       // 0.5rem
md: 12,      // 0.75rem
lg: 16,      // 1rem
xl: 24,      // 1.5rem
xxl: 32,     // 2rem
xxxl: 40,    // 2.5rem
huge: 56,    // 3.5rem
section: 72  // 4.5rem
```

### Aplicação prevista no painel (valores de referência):

- entre rótulo e campo: sm (8px);
- entre campos de um formulário: lg (16px);
- entre botões de ação de uma mesma linha: xl (24px);
- entre os botões de um menu (Home e Aulas): xl (24px);
- espaço interno de cards: xl (24px);
- espaço interno de linhas de lista: lg (16px) na vertical e xl (24px) na horizontal;
- entre linhas da lista: md (12px);
- entre blocos do editor de conteúdo: lg (16px);
- entre seções (formulário e lista): xxxl (40px);
- entre o cabeçalho e o conteúdo: huge (56px);
- margem lateral da página: xxl (32px);
- entre grandes áreas da tela (por exemplo, o menu e o botão Voltar no canto): section (72px).

---

## 9. Bordas e cantos

Os componentes possuem cantos arredondados, seguindo a mesma lógica do aplicativo. Os valores abaixo são referências de design, não garantias de dimensões CSS exatas:

```ts
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};
```

### Aplicação no painel:
- sm: botões pequenos dentro de linhas de lista (Editar, Remover);
- md: campos de texto longo (áreas de texto dos blocos);
- lg: cards, blocos do editor e linhas de lista;
- xl: referência para componentes de destaque; a confirmação de remoção atual é nativa e não usa esse raio personalizado;
- pill: campos de uma linha e botões principais (Entrar, Cadastrar, Voltar, Salvar, Cancelar).

### Sombras e elevação
Para destaque e breve sensação de sombreamento e elevação, foram utilizados tons levemente mais claros em torno da delimitação dos componentes principais, como botões e cards, cabeçalhos e blocos informativos.

---

## 10. Ícones

As ações e os elementos de navegação do painel são identificados por texto. A tela principal também exibe o ícone de cavaquinho; o controle de retorno é apresentado no cabeçalho.

Biblioteca escolhida: https://lucide.dev/icons

Ícone escolhido para botão "voltar": https://lucide.dev/icons/arrow-big-left

- Remover: botão de texto "Remover";
- Mover itens: botões de texto "Subir" e "Descer";
- Títulos: sem elementos de decoração ao lado do texto.

A única exceção são os controles nativos do navegador (como a seta de um campo de seleção), que não são ícones do projeto.

---

## 11. Área de clique e interação

Elementos interativos precisam possuir área de clique adequada e espaçamento suficiente para evitar cliques acidentais, especialmente:

- botões Editar e Remover de cada linha da lista;
- botões Subir e Descer do editor de blocos;
- botões de ação dos formulários (Cadastrar, Salvar, Cancelar, Voltar).

---

## 12. Navegação
As telas administrativas não possuem barra de navegação persistente. A rota `painelAdm` apresenta os acessos às áreas de gerenciamento:

```ts
Painel Administrativo
  ├── Níveis
  ├── Tópicos
  ├── Exercícios
  ├── Músicas
  ├── Missões
  └── Usuários
```
        
- O acesso ao painel ocorre após o login compartilhado com o aplicativo; usuários cujo perfil não tem tipo administrativo são redirecionados para a área do aluno.
- O menu do painel oferece acesso direto às seis áreas, sem uma tela intermediária exclusiva para Aulas.
- As telas administrativas usam cabeçalho com título da tela e identificação do administrador. O controle de retorno fica no cabeçalho; na página principal, retorna à área do aluno.

---

## 13. Componentes

### 13.1 Botão

Preenchimento botoes, borda bordas, texto titulo, formato pill. Utilizado em menus, formulários e navegação.

### 13.2 Botão pequeno de linha

Versão reduzida do botão, formato sm, utilizada dentro das linhas das listas (Editar).

### 13.3 Botão destrutivo
Preenchimento destructive, borda destructiveBordas, texto destructiveTexto. A ação de remoção é apresentada com confirmação nativa do React Native (`Alert.alert`), não em uma janela modal própria.

### 13.4 Campo de preenchimento

Rótulo acima do campo, em titulo. Fundo campoInput, borda bordaInput, texto de exemplo em placeholder. Em caso de erro, a mensagem aparece logo abaixo do campo em destructiveTexto. Variações:
- campo de texto de uma linha (pill);
- campo numérico (recompensa, pontos de desbloqueio, ordem);
- campo de senha;
- área de texto (md), utilizada nos blocos de texto;
- campo de seleção (nível de um tópico ou exercício, tipo de bloco), com a mesma aparência dos campos de texto.

### 13.5 Card e faixa de seção

Fundo cards, borda bordas, formato lg. A faixa de título de seção usa o mesmo fundo cards, com texto titulo.

### 13.6 Linha de lista

Cada item cadastrado é uma linha com:
- à esquerda, a descrição do item (titulo) e uma informação secundária (subTitulo);
- as ações Editar e Remover, quando disponíveis.

```ts
Completa 1 exercício diariamente.                  [ Editar ] [ Remover ]
  Recompensa: 10 pontos.
```

### 13.7 Editor de blocos

O editor atual é usado em tópicos, exercícios e músicas. Cada bloco editável apresenta seu tipo, campos específicos e controles para subir, descer ou remover o bloco. A ordem mantida pelo editor é a ordem dos blocos no conteúdo.

| Tipo disponível | Campos |
| :--- | :--- |
| **Texto** | Área de texto |
| **Enunciado** | Área de texto |
| **Cifra** | Conteúdo da cifra e acordes utilizados |
| **Diagrama de acorde** | Nome do acorde e seletores opcionais para dedos e casas das quatro cordas |

O administrador escolhe um desses tipos em um seletor e usa o botão "Adicionar bloco". O editor valida os campos de cada bloco, mas permite salvar o conteúdo sem blocos. Tipos existentes fora dos quatro listados são preservados, porém não podem ser editados, reordenados ou removidos pelo editor.

Imagem, áudio, vídeo, link e um tipo independente de título não estão disponíveis para criação pelo editor atual.

### 13.8 Confirmação de remoção

As telas solicitam confirmação nativa antes de remover um registro. A confirmação atual não verifica se existem outros registros relacionados ao item.

---

## 14. Telas

### 14.1 Login

O login é compartilhado com o aplicativo e utiliza email e senha do Firebase Authentication. Após a autenticação, o acesso às rotas administrativas depende do tipo do perfil do usuário.

### 14.2 Cadastro de conta

O cadastro também é compartilhado com o aplicativo e solicita nome, email e senha. O fluxo cadastra uma conta de aluno; não é uma tela para criar administradores.

### 14.3 Painel Administrativo

O cabeçalho identifica o painel e o usuário. A tela apresenta seis acessos diretos para Níveis, Tópicos, Exercícios, Músicas, Missões e Usuários. O retorno do cabeçalho direciona à área do aluno; não há um botão Sair dedicado nesta tela.

### 14.4 Acesso às áreas de gerenciamento

Não existe uma tela intermediária exclusiva de Aulas. Cada opção do painel abre diretamente sua tela administrativa correspondente.

---

## 15. Estados de interface

Todo componente que depende de dados deve considerar pelo menos:

```text
Loading
Success
Empty
Error
```

---

### Empty State

Quando não houver conteúdo, o estado vazio explica o que está vazio e o que o administrador pode fazer:

```ts
Nenhuma missão cadastrada.

Use o formulário acima para cadastrar a primeira missão.
```

O Empty State explica:

- o que está vazio;
- por que pode estar vazio;
- o que o usuário pode fazer.

---

### Error State

Erro de comunicação:

```ts
Não foi possível carregar este conteúdo.

Verifique sua conexão e tente novamente.

[ TENTAR NOVAMENTE ]
```

Erro ao gravar (cadastrar, editar, excluir ou ordenar):

```ts
Não foi possível concluir a operação.

Nenhuma alteração foi feita. Verifique sua conexão e tente novamente.
```

- Sessão inválida: o administrador é direcionado para a tela de login.

Exclusão com dependências (comportamento especificado, ainda não implementado):

Quando o item possui itens associados (por exemplo, um nível com tópicos, um tópico com exercícios ou músicas e exercícios com registros de alunos), o sistema verifica as dependências antes de excluir e informa o motivo:

```ts
Não foi possível excluir este nível.

Ele possui tópicos ou exercícios associados.
Remova ou mova esses itens antes de excluí-lo.
```

Na implementação atual, a exclusão apresenta uma confirmação nativa, mas não verifica dependências antes de remover o documento. Essa validação permanece como comportamento desejado, não como comportamento disponível.



