# *CavacoLearn:* Desenvolvimento de aplicativo mobile para estudo autônomo da teoria e prática inicial do cavaquinho.

O CavacoLearn é um aplicativo mobile com sistema gerenciador via web, gratuito e open source, destinado ao ensino dos fundamentos básicos do cavaquinho, desenvolvido com React Native, Expo e TypeScript.

## Visão Geral
O projeto tem como objetivo permitir que o usuário:

`cadastre matérias,
organize tópicos por matéria,
registre sessões de estudo,
acompanhe tempo estudado e desempenho em questões`

## Estrutura do Repositório

```text
├── CavacoLearn-Codigo/      # Implementações do projeto
└── documentacao/     # Documentação do projeto
```

## Como testar o app?

Para rodar a versão experimental do aplicativo no seu celular, basta seguir os passos abaixo:


### 1: Checar e/ou realizar os Pré-Requisitos

Antes de rodar o aplicativo, é necessario ter instalado na sua maquina (Desktop ou Notebook):
* **Node.js**: versão estável 18 ou superior
* Baixar o aplicativo **Expo Go** na versão 58 (mesma versão do Expo SDK do código)

### Verificar a Instalação:

```bash
node --version
npm --version
```

### Instalar as Dependências do Sistema

Pela aba "Code" desta pagina, baixe o projeto compactado e extraia a pasta do projeto(Ficará algo parecido com hebert-CavacoLearn/ no gerenciador de arquivos da sua maquina).

Abra o terminal e se direcione para o diretório do projeto:

```bash
cd #pasta onde está a pasta do projeto hebert-CavacoLearn
cd CavacoLearn-Codigo/
cd Cavaco-Learn/
```
O esperado é a CLI estar como abaixo:

```text

```
 Se localizado no lugar indicado, execute neste mesmo terminal

 ```bash
npm install
```

Espere o download se concretizar e por fim, neste mesmo terminal novamente, execute:

```
npx expo start --tunnel ngrok
# ou apenas
npx expo start #caso o celular de teste e a maquina com a aplicação estejam na mesma rede

# Depois pressione:
# 'i' para abrir no iOS Simulator
# 'a' para abrir no Android Emulator
# 'w' para abrir no navegador (web)
# ou apenas leia o codigo QR que apareceu na tela com o leitor do aplicativo Expo-Go no celular
```

## Troubleshooting (Possíveis erros)

1. **As dependências não foram instaladas ou a pasta `node_modules` está incompleta?**
   ```bash
   cd hebert-CavacoLearn/
   cd CavacoLearn-Codigo/
   cd Cavacolearn/
   npm install
   ```

2. **A porta 8081 já está em uso?**
   ```bash
   cd hebert-CavacoLearn/
   cd CavacoLearn-Codigo/
   cd Cavacolearn/
   npx expo start --clear
   ```

3. **O aplicativo não abre no celular?**
   Verifique se o computador e o celular estão na mesma rede. Se não estiverem, tente:
   ```bash
   cd hebert-CavacoLearn/
   cd CavacoLearn-Codigo/
   cd Cavacolearn/
   npm install @expo/ngrok
   npx expo start --tunnel
   ```
# Stack atual

- Expo SDK 58 com React Native 
- TypeScript
- Lucide React Native(Ícones)
- Firebase (Firestore, Auth e SDK)
- Github e Git
  

# Recursos Adicionais

...
