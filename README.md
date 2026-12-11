# Pigz Comanda: Mapa de Mesas

App React Native (CLI, sem Expo) para listar, pesquisar e filtrar mesas e comandas de restaurante.

**Stack:** TypeScript · React Native 0.89 · Redux Toolkit + redux-persist (AsyncStorage) · Axios · json-server (API mock)

## Pré-requisitos

- Node.js ≥ 22.11
- Android Studio com SDK, NDK `28.2.13676358` e um emulador configurado
- iOS: sei lá

## Instalação

```sh
npm install
```

## Como rodar

Use três terminais, todos na raiz do projeto:

| Terminal | Comando           | O que faz                                                              |
| -------- | ----------------- | ---------------------------------------------------------------------- |
| 1        | `npm start`       | Inicia o Metro (servidor do código JS)                                 |
| 2        | `npm run api`     | Gera o `db.json` com 100 mesas e sobe a API em `http://localhost:3000` |
| 3        | `npm run android` | Compila e instala o app no emulador                                    |

O emulador precisa estar ligado, na tela inicial do Android, antes do passo 3.

### API

- Endpoint: `GET /mesas`
- O `db.json` é recriado a cada `npm run api`, com horários relativos ao momento da execução. Ele não é versionado.
- No emulador Android, a API é acessada por `http://10.0.2.2:3000`, configurado em `src/services/api.ts`.

## Estrutura (MVVM)

```
src/
├── models/      Tipos e regras de negócio da mesa
├── services/    Comunicação com a API
├── store/       Redux (estado global + persistência)
├── viewmodels/  Lógica das telas (filtros, pesquisa, paginação)
├── views/       Telas
├── components/  Componentes reutilizáveis
├── theme/       Cores, fontes e espaçamentos
└── utils/       Funções auxiliares
scripts/
└── gerar-db.js  Gerador de dados da API mock
```

## Problemas comuns

| Erro                          | Solução                                                                 |
| ----------------------------- | ----------------------------------------------------------------------- |
| Mudança no código não aparece | `npm start -- --reset-cache` e recarregar o app (`R` duas vezes)        |
| `EADDRINUSE :3000`            | A API já está rodando. Encerre com `fuser -k 3000/tcp`                  |
| `device is still booting`     | Aguarde o emulador terminar de ligar e rode de novo                     |
| Erro de KSP no AsyncStorage   | `android/gradle.properties` deve conter `AsyncStorage_kspVersion=2.3.7` |
