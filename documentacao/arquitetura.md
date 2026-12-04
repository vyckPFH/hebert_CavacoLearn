# Arquitetura 

## 1. Introdução

Este documento apresenta a arquitetura do sistema CavacoLearn, descrevendo a organização geral do projeto, as camadas utilizadas, as responsabilidades de cada uma e os padrões de nomenclatura adotados para pastas e arquivos.

O projeto é organizado em diretórios principais, que agrupam o código-fonte do aplicativo, a documentação e os materiais de apoio necessários para o desenvolvimento e a utilização do sistema.

---

## 2. Visão geral da arquitetura

O CavacoLearn oferece duas experiências: o aplicativo destinado aos alunos e as telas administrativas acessadas pela Web. As duas fazem parte do mesmo projeto Expo/React Native e compartilham rotas, componentes, tipos, serviços e configuração do Firebase; o painel não é um projeto Web independente.

O projeto é desenvolvido com React Native, Expo e TypeScript, e utiliza Firebase Authentication e Cloud Firestore. As operações de leitura e escrita são realizadas pelos serviços em `src/services/`, que usam o SDK do Firebase.

As telas administrativas podem ser abertas no navegador por meio das rotas do Expo Router em `app/admin/`. Elas usam os mesmos serviços e dados do aplicativo.

De maneira geral, a arquitetura pode ser representada pelo seguinte fluxo:

- **Aplicativo móvel / Painel Web → Camadas de serviços → Infraestrutura de dados.**

---

## 3. Estrutura geral

A estrutura atual do projeto no repositório pode ser representada da seguinte maneira:

```text
hebert_CavacoLearn/
├── CavacoLearn-Codigo/                 # Código e materiais auxiliares de desenvolvimento
│   └── Cavaco_Learn/                   # Aplicativo Expo: mobile e rotas administrativas Web
│       ├── app/                        # Rotas do Expo Router e associação entre URL e tela
│       │   ├── admin/                  # Rotas de gerenciamento administrativo
│       │   ├── conteudo/                # Rota dinâmica para tópico, exercício ou música
│       │   ├── nivel/                   # Rota dinâmica de detalhes de um nível
│       │   ├── _layout.tsx              # Layout raiz, sessão e configuração da navegação
│       │   └── *.tsx                    # Rotas de login, início, níveis, perfil e outras áreas
│       ├── assets/                      # Imagens e recursos estáticos do aplicativo
│       ├── src/                         # Implementação organizada por responsabilidade
│       │   ├── componentes/             # Componentes visuais reutilizáveis
│       │   │   └── PainelAdministrativo/ # Componentes compartilhados do painel
│       │   ├── services/                # Firebase, autenticação, consultas e gravações
│       │   ├── telas/                   # Telas completas usadas pelas rotas
│       │   │   └── admin/               # Telas e proteção de acesso administrativo
│       │   ├── theme/                   # Tokens visuais: cores, tipografia e medidas
│       │   ├── types/                   # Modelos e contratos dos dados em TypeScript
│       │   └── utils/                   # Funções auxiliares reutilizáveis
│       ├── app.json                     # Configurações do Expo
│       ├── package.json                 # Dependências e comandos do projeto
│       ├── package-lock.json            # Versões resolvidas das dependências npm
│       └── tsconfig.json                # Configurações do TypeScript
├── documentacao/                        # Especificação e descrição do sistema
│   ├── casos_de_uso/                    # Fluxos de interação por requisito e ator
│   ├── interfaces/                      # Especificações visuais do app e painel
│   ├── arquitetura.md                   # Organização e responsabilidades técnicas
│   ├── BD.md                            # Modelo das coleções e relações de dados
│   ├── requisitos.md                    # Requisitos funcionais e não funcionais
│   ├── regras_de_negocio.md             # Regras que orientam o comportamento do sistema
│   └── visao.md                         # Objetivo, escopo e visão do produto
├── LICENSE                              # Termos de licença do repositório
└── README.md                            # Apresentação e instruções iniciais do projeto
```

### Representação das áreas do repositório

- **`CavacoLearn-Codigo/`** agrupa o código-fonte do sistema e os materiais diretamente relacionados ao desenvolvimento.
- **`Cavaco_Learn/`** é o projeto Expo/React Native. Ele atende ao aplicativo móvel e também fornece as rotas administrativas acessadas pela Web, reaproveitando serviços, tipos, componentes e autenticação. Portanto, o painel não é um projeto independente nesta estrutura.
- **`app/`** contém os arquivos de rota do Expo Router. A hierarquia de pastas determina os caminhos da aplicação; por exemplo, `app/admin/` reúne endereços do painel, enquanto `app/conteudo/` e `app/nivel/` usam segmentos dinâmicos para identificar o item consultado.
- **`src/`** concentra a implementação organizada em camadas. `componentes/` apresenta elementos de interface reutilizáveis; `telas/` compõe páginas completas; `services/` concentra acesso ao Firebase e operações de dados; `types/` descreve o formato dos dados; `theme/` centraliza decisões visuais; e `utils/` reúne funções auxiliares.
- **`assets/`** guarda recursos estáticos incluídos no projeto, como imagens, fontes e ícones. O painel atual não oferece envio de arquivos de conteúdo para o Firebase Storage.
- **`documentacao/`** mantém os artefatos de análise e especificação. Os casos de uso registram interações, as interfaces descrevem a experiência visual, e os documentos da raiz detalham arquitetura, dados, requisitos, regras e visão do produto.
- **`README.md`** serve como ponto de entrada para quem abre o repositório, com contexto e instruções gerais. **`LICENSE`** informa as condições de uso e distribuição do código.
- **`package.json`, `package-lock.json`, `app.json` e `tsconfig.json`** configuram, respectivamente, dependências e comandos npm, versões resolvidas, opções do Expo e verificação TypeScript.
- **`node_modules/` e `.expo/`** são diretórios gerados localmente pelas ferramentas de desenvolvimento. Não são parte da arquitetura-fonte do sistema e não devem ser incluídos na estrutura principal documentada.

---

## 4. Organização dos módulos do sistema

O sistema CavacoLearn separa as funcionalidades destinadas aos alunos das funcionalidades administrativas, mas ambas são experiências do mesmo projeto.

### 4.1. Experiência do aluno

O aplicativo disponibiliza conteúdos de aprendizagem, exercícios, músicas e demais funcionalidades destinadas aos alunos, incluindo níveis, progresso, missões e perfil.

Sua estrutura utiliza React Native, Expo e TypeScript, com rotas em `app/` e implementação organizada em `src/`.

### 4.2. Experiência administrativa na Web

As telas administrativas são acessadas pelo navegador, mas não constituem outro projeto nem possuem dependências ou serviços próprios. O acesso é protegido pelas verificações administrativas implementadas nas telas.

Entre suas responsabilidades estão:

- Gerenciamento de níveis de aprendizagem.
- Gerenciamento de tópicos.
- Cadastro e manutenção de exercícios.
- Gerenciamento de músicas.
- Organização e manutenção dos blocos de conteúdo.
- Administração de informações utilizadas pelo aplicativo.
- Cadastro e gerenciamento de usuários alunos.

O gerenciamento de conteúdo atualmente oferece campos para os tipos de bloco texto, enunciado, cifra e diagrama de acorde. Tipos existentes fora desse conjunto não podem ser editados pelo editor administrativo. A disponibilidade de campos no painel não implica, por si só, suporte completo de renderização no aplicativo.

---

## 5. Estrutura do projeto Expo

Dentro de `Cavaco_Learn/` ficam as rotas do aplicativo e do painel Web, além dos componentes, telas, serviços, tipos e configurações compartilhados.

```text
Cavaco_Learn/
├── app/                              # Rotas do Expo Router para aluno e administrador
│   ├── admin/                        # Rotas administrativas
│   ├── conteudo/[tipo]/[id].tsx      # Rota dinâmica para conteúdo
│   ├── nivel/[id].tsx                # Rota dinâmica para nível
│   ├── _layout.tsx                   # Layout e navegação raiz
│   └── *.tsx                         # Demais rotas da aplicação
├── src/
│   ├── componentes/                  # Componentes reutilizáveis
│   │   ├── PainelAdministrativo/     # Componentes compartilhados pelo painel
│   │   ├── ContentRenderer.tsx       # Renderização dos blocos para o aluno
│   │   └── EditorBlocosAdmin.tsx     # Edição dos tipos de bloco suportados
│   ├── services/                     # Acesso ao Firebase e operações de dados
│   ├── telas/                        # Telas usadas pelas rotas
│   │   └── admin/                    # Telas administrativas e proteção de acesso
│   ├── theme/                        # Cores, tipografia, espaçamento e bordas
│   ├── types/                        # Tipos TypeScript dos dados
│   └── utils/                        # Funções auxiliares
├── assets/                           # Recursos estáticos incluídos no projeto
├── app.json                          # Configuração do Expo
├── package.json                      # Dependências e comandos do projeto
├── package-lock.json                 # Versões resolvidas das dependências
└── tsconfig.json                     # Configuração do TypeScript
```

As principais pastas e arquivos possuem as seguintes responsabilidades:

### 5.1. Pasta `app/`

Contém os arquivos de rota do Expo Router. A hierarquia das pastas define os caminhos da aplicação, incluindo as rotas administrativas em `app/admin/`.

### 5.2. Pasta `src/componentes/`

Contém componentes reutilizáveis da interface. `ContentRenderer.tsx` exibe os blocos de conteúdo ao aluno; `EditorBlocosAdmin.tsx` oferece edição dos tipos de bloco suportados; `PainelAdministrativo/` reúne elementos compartilhados pelas telas administrativas.

### 5.3. Pasta `src/telas/`

Contém telas completas da aplicação. `admin/` reúne as telas de gerenciamento e `useAdminGuard.ts`, que verifica o acesso administrativo.

### 5.4. Pasta `src/services/`

Concentra operações de dados e integração com Firebase. Há serviços para níveis, tópicos, exercícios, músicas, missões e usuários, além da configuração Firebase e do gerenciamento da sessão.

### 5.5. Pasta `src/types/`

Define os tipos TypeScript usados pelos dados do sistema, incluindo os tipos de bloco de conteúdo.

### 5.6. Pasta `src/theme/`

Centraliza cores, tipografia, espaçamento e bordas usados pela interface.

### 5.7. Pasta `src/utils/`

Reúne funções auxiliares. `cores.ts`, por exemplo, contém validação de cores hexadecimais.

### 5.8. Pasta `assets/`

Armazena recursos estáticos incluídos no projeto.

### 5.9. Arquivos de configuração

`app.json` configura o Expo; `package.json` declara dependências e comandos; `package-lock.json` registra as versões resolvidas; e `tsconfig.json` configura o TypeScript. O projeto usa Expo Router como entrada e organização de rotas; não há arquivos `App.tsx` ou `index.ts` na raiz do projeto como ponto de entrada.

---

## 6. Camadas e suas responsabilidades

A organização interna do sistema utiliza camadas com responsabilidades distintas, buscando separar a implementação das funcionalidades, a comunicação com serviços externos e a definição das estruturas de dados.

### 6.1. Camada de interface

Responsável pela apresentação das informações ao usuário e pela interação com as funcionalidades do sistema.

Na experiência do aluno, a organização contempla:

- `telas/`: reúne as telas completas do aplicativo, associadas aos fluxos de navegação.
- `componentes/`: reúne componentes reutilizáveis da interface, como botões, campos de entrada e o renderer de conteúdo.

As telas administrativas são implementadas na mesma estrutura: rotas em `app/admin/`, telas em `src/telas/admin/` e componentes compartilhados em `src/componentes/PainelAdministrativo/`.

### 6.2. Camada de serviços

Responsável por concentrar operações relacionadas às funcionalidades do sistema e à comunicação com serviços externos.

Essa responsabilidade é representada por `src/services/`. Tanto as telas do aluno quanto as administrativas chamam esses serviços, que usam o SDK do Firebase.

### 6.3. Camada de tipos

Responsável por definir interfaces, tipos e estruturas de dados utilizadas pelas duas experiências. É representada pela pasta `src/types/`.

### 6.4. Camada de utilitários

Contém funções auxiliares e reutilizáveis usadas pelas diferentes partes do sistema. É representada pela pasta `src/utils/`.

### 6.5. Camada de recursos visuais

Representada pela pasta `assets/` no sistema mobile, responsável por armazenar imagens, fontes e demais recursos utilizados na apresentação visual do aplicativo. 

---

## 7. Integração com o Firebase

O aplicativo utiliza o Firebase como infraestrutura de autenticação e armazenamento de dados.

A configuração dos serviços está no arquivo `src/services/firebase.ts`.

### 7.1. Firebase Authentication

O Firebase Authentication é utilizado para gerenciar a autenticação dos usuários.

A configuração considera ambientes Web e React Native. No ambiente React Native, é utilizada a persistência de autenticação com AsyncStorage, permitindo manter o estado de autenticação entre inicializações do aplicativo.

### 7.2. Cloud Firestore

O Cloud Firestore é utilizado como banco de dados para armazenar as informações do sistema.

Os serviços utilizam operações disponibilizadas pelo SDK do Firebase, como `collection`, `doc`, `getDoc`, `getDocs`, `addDoc`, `setDoc`, `updateDoc`, `deleteDoc`, `query`, `where`, e `orderBy`.

### 7.3. Uso do Firebase pelas telas administrativas

As telas administrativas usam a mesma configuração em `src/services/firebase.ts`, a autenticação do Firebase e os serviços compartilhados com o aplicativo. As operações de gerenciamento são executadas diretamente pelos serviços do projeto no Cloud Firestore. Não há uma API REST intermediária nem uma segunda configuração Firebase exclusiva para o painel.

---

## 8. Organização dos blocos de conteúdo

O projeto possui definições de tipos para organizar os blocos de conteúdo utilizados no aplicativo. Essas definições estão concentradas principalmente no arquivo `src/types/bloco.ts`.

Entre os tipos de bloco identificados estão:

- `texto`;
- `diagrama_acorde`;
- `audio`;
- `video`;
- `cifra`;
- `enunciado`.

A estrutura `BlocoConteudo` permite representar informações relacionadas ao conteúdo, como tipo, ordem e configuração, sendo possível definir diferentes formatos de conteúdo dentro da estrutura de aprendizagem. 

### 8.1. Gerenciamento e renderização atuais

O editor administrativo permite criar e editar blocos `texto`, `enunciado`, `cifra` e `diagrama_acorde`. É possível alterar a ordem desses blocos. Quando um registro possui um tipo fora desse conjunto, o editor informa que ele é preservado, mas não pode ser editado por esse gerenciador.

O renderer do aluno apresenta texto e enunciado como texto, cifra como texto em um card, e diagrama de acorde com nome e informação textual dos dedos. Para blocos `audio`, exibe um card com informações textuais, como BPM, mas não reproduz arquivo de áudio. Não há tipo `imagem` na união atual de tipos; blocos `video` não têm reprodução específica. Tipos não tratados são apresentados pelo caminho de fallback textual do renderer. Portanto, a existência de tipos no modelo de dados não significa que haja suporte completo de cadastro ou exibição.

A validação do editor verifica os campos preenchidos em cada bloco, mas permite salvar uma lista vazia de blocos. Assim, a exigência de conteúdo obrigatório descrita em alguns casos de uso ainda não é aplicada pelo formulário.

---

## 9. Fluxo de dados e funcionamento dos serviços

A comunicação entre o aplicativo e o banco de dados ocorre por meio dos serviços implementados na pasta `src/services/`.

De maneira geral, o fluxo de dados acontece da seguinte forma:

1. Uma funcionalidade do aplicativo solicita uma operação.
2. O serviço correspondente recebe a solicitação.
3. O serviço utiliza o SDK do Firebase para realizar a operação necessária.
4. O Firebase executa a leitura ou escrita dos dados.
5. O resultado da operação é retornado ao aplicativo.

### 9.1. Operações relacionadas aos conteúdos e missões

Os arquivos `niveis.ts`, `topicos.ts`, `exercicios.ts`, `musicas.ts` e `missoes.ts` concentram operações relacionadas à obtenção e ao gerenciamento dos dados desses elementos.

### 9.2. Operações relacionadas aos usuários

Os arquivos `UsuarioService.ts` e `SessaoService.ts` concentram operações relacionadas aos perfis dos usuários, ao acompanhamento do progresso e à sessão.

Entre as operações gerais estão:

- Obtenção ou criação de perfil.
- Sincronização de informações do perfil.
- Registro de conclusão de tópicos.
- Registro de conclusão de exercícios.
- Atualização da pontuação.
- Resgate de missões.
- Desbloqueio de músicas.

Os pontos de um exercício são definidos no próprio exercício e creditados uma única vez na primeira conclusão, usando o registro de exercícios concluídos. As recompensas de missões são creditadas após o resgate.

### 9.3. Fluxo das operações administrativas

1. O administrador acessa uma rota em `app/admin/` e passa pela verificação de acesso administrativo.
2. A tela carrega registros e opções de relacionamento por meio dos serviços em `src/services/`.
3. O administrador preenche ou altera os campos disponíveis e confirma a operação.
4. A tela valida os campos previstos no formulário e chama o serviço correspondente.
5. O serviço lê ou grava os dados no Cloud Firestore; a tela apresenta o resultado e atualiza a listagem.

As operações de exclusão exibem confirmação, mas os serviços de exclusão consultados removem diretamente o documento. Não foi identificada uma verificação de dependências associadas antes da exclusão.

### 9.4. Dados compartilhados entre as experiências

O aplicativo e as telas administrativas utilizam as mesmas coleções do Cloud Firestore por meio dos serviços compartilhados. Um cadastro ou edição realizado no painel passa a compor os dados consultados pelo aplicativo; não existe sincronização entre dois bancos ou comunicação entre dois projetos separados.

---

## 10. Dependências e configuração

As dependências utilizadas pelas experiências do aluno e administrativa são declaradas em um único `package.json`, na raiz de `Cavaco_Learn/`.

Entre as principais tecnologias e bibliotecas utilizadas estão:

- React Native: desenvolvimento da aplicação móvel.
- Expo: ferramentas e ambiente de desenvolvimento.
- TypeScript: tipagem estática do código.
- Firebase: serviços de autenticação e armazenamento.
- AsyncStorage: persistência local utilizada na configuração da autenticação no ambiente React Native.

As bibliotecas instaladas ficam disponíveis em `node_modules/`, diretório gerado localmente. Não há um `package.json` independente para o painel Web.

---

## 11. Padrões de nomenclatura

O projeto adota padrões de nomenclatura para facilitar a identificação de pastas, arquivos, classes e demais elementos do código.

Os padrões definidos são:

- **Pastas:** a primeira letra deve ser minúscula.
- **Classes:** a primeira letra deve ser maiúscula.
- **Variáveis e funções:** utilização do padrão `lowerCamelCase`.
- **Arquivos:** nomes descritivos, preferencialmente em letras minúsculas, podendo utilizar underline (`_`) em alguns casos.

Exemplos:

| Elemento | Exemplo |
| -------- | ---------------------- |
| Pasta | `services/` |
| Pasta | `componentes/` |
| Classe | `UsuarioPerfil` |
| Variável | `nomeUsuario` |
| Função | `obterPerfil()` |
| Arquivo | `UsuarioService.ts` |
| Arquivo | `regras_de_negocio.md` |

A adoção desses padrões busca manter a consistência e facilitar a manutenção do projeto.

Os padrões de nomenclatura utilizados no painel Web são os mesmos.

---

## 12. Configuração do projeto

A configuração do ambiente de desenvolvimento está distribuída entre os arquivos principais do projeto:

- `app.json`: configurações do Expo.
- `package.json`: dependências e scripts.
- `tsconfig.json`: configurações do TypeScript.
- `app/_layout.tsx`: layout raiz e configuração da navegação do Expo Router.
- Arquivos em `app/`: rotas das experiências do aluno e administrativa.

As rotas administrativas usam a configuração Web do mesmo projeto Expo. Não há arquivos de entrada, dependências ou configuração específicos para um segundo projeto de painel.
