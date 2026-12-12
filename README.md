# Pigz Comanda: Mapa de Mesas

App React Native (CLI, sem Expo) para listar, pesquisar e filtrar mesas e comandas de restaurante.

**Stack:** TypeScript · React Native 0.89 · Redux Toolkit + redux-persist (AsyncStorage) · Axios · json-server (API mock) · MaterialIcons · Poppins

## Funcionalidades

- Grade de mesas em 3 colunas, com cor por status
- Card com cliente (ou nº de comandas e pessoas), tempo sem pedido, valor total e atendente
- Pesquisa por cliente, número da mesa ou atendente, sem diferenciar acentos e maiúsculas
- Scroll infinito: renderiza 20 mesas por vez
- Mesas salvas no AsyncStorage: o app funciona mesmo com a API fora do ar
- Puxar a lista para baixo recarrega da API
- Status e minutos atualizados automaticamente a cada 30 s

## Regras de status

| Cor         | Status         | Regra                            |
| ----------- | -------------- | -------------------------------- |
| ⬜ Branco   | Livre          | Sem comandas                     |
| 🟨 Amarelo  | Sem pedido     | Mesa aberta, nenhum pedido feito |
| 🟩 Verde    | Em atendimento | Último pedido há menos de 15 min |
| 🟥 Vermelho | Ociosa         | 15 min ou mais sem novo pedido   |

O limite de 15 min fica em `LIMITE_OCIOSIDADE_MIN` (`src/models/Mesa.ts`).

## Pré-requisitos

- Node.js ≥ 22.11
- Android Studio com SDK, NDK `28.2.13676358` e um emulador configurado
- iOS: não testado (projeto desenvolvido em Linux). Exige macOS e Xcode. As fontes Poppins e os ícones ainda precisam ser registrados no `Info.plist`.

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
├── models/      Mesa (tipos + regras de status) e MesaItem (mesa pronta para a tela)
├── services/    Cliente axios e busca de mesas
├── store/       Redux: slice de mesas, persistência e hooks tipados
├── viewmodels/  useMesasViewModel: pesquisa, paginação, relógio
├── views/       MesasScreen
├── components/  Icone, Cabecalho, BarraPesquisa, MesaCard
├── theme/       Cores, fontes e espaçamentos
└── utils/       Formatadores (moeda, tempo) e pesquisa
scripts/
└── gerar-db.js  Gerador de dados da API mock
```

**Fluxo:** API → service → Redux (persistido) → ViewModel (status, pesquisa, paginação) → View.

## Decisões técnicas

- **Todas as mesas no Redux, paginação só na renderização:** a pesquisa precisa ver as 100 mesas, mas a tela desenha só 20 por vez.
- **Status calculado, não salvo:** uma mesa passa de verde para vermelha sozinha com o tempo, sem nova chamada à API.
- **Persistência seletiva:** só `itens` e `atualizadoEm` vão para o AsyncStorage. Estados de carregamento e erro não são salvos.
- **Otimização para aparelhos de 1 GB:** `FlatList`, componentes com `memo`, `useMemo` e `useCallback` no ViewModel e na View, e `useDeferredValue` na pesquisa.
- **Responsividade:** o tamanho dos cards é calculado a partir de `useWindowDimensions`, e os textos longos são cortados com `numberOfLines`.

## Problemas comuns

| Erro                          | Solução                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------- |
| Mudança no código não aparece | `npm start -- --reset-cache` e recarregar o app (`R` duas vezes)                 |
| `EADDRINUSE :3000`            | A API já está rodando. Encerre com `fuser -k 3000/tcp`                           |
| `device is still booting`     | Aguarde o emulador terminar de ligar e rode de novo                              |
| Erro de KSP no AsyncStorage   | `android/gradle.properties` deve conter `AsyncStorage_kspVersion=2.3.7`          |
| Ícones aparecem como `?`      | Recompile com `npm run android`                                                  |
| Minutos errados nos cards     | Relógio do emulador fora de sincronia: ative a hora automática nas configurações |
