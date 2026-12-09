# Fauna dos Biomas Brasileiros

**Tema:** Fauna dos Biomas Brasileiros  
**Autor:** [SEU NOME]  
**Disciplina:** Desenvolvimento Mobile — **Professor(a):** [PROFESSOR]

## Descrição

Aplicativo móvel desenvolvido em React Native com Expo para explorar os seis biomas brasileiros, consultar animais nativos catalogados localmente e pesquisar espécies da fauna brasileira em tempo real via API pública do iNaturalist. Conta com autenticação por e-mail e senha, lista de favoritos sincronizada na nuvem, perfil editável e diário de observações armazenado no Cloud Firestore.

## Tecnologias utilizadas

- **Expo SDK 58** (`expo`, `expo-status-bar`)
- **React 19** e **React Native 0.88** (apenas componentes funcionais e hooks)
- **React Navigation 7** (`@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/drawer`)
- **Gestos, animações e UI:** `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets`, `react-native-screens`, `react-native-safe-area-context`, `@expo/vector-icons` (`Ionicons`), `@react-native-picker/picker`, `@react-native-community/slider`
- **Persistência local e nuvem:** `@react-native-async-storage/async-storage`, **Firebase** (`firebase/app`, `firebase/auth`, `firebase/firestore`)
- **API externa:** API pública do [iNaturalist](https://api.inaturalist.org/v1)

## Atendimento aos requisitos

| Requisito | Como foi atendido | Arquivos principais |
|---|---|---|
| Apenas componentes funcionais | Todos os componentes e telas usam funções e hooks (`useState`, `useEffect`) | `App.js`, `src/screens/*`, `src/components/*` |
| Hooks customizados | Requisições com `AbortController`, debounce na busca, estado de Auth e favoritos em tempo real | `src/hooks/useFetch.js`, `src/hooks/useDebounce.js`, `src/hooks/useAuth.js`, `src/hooks/useFavoritos.js` |
| Navegação híbrida (Drawer + Stack) | Fluxo público (Login/Registro) e fluxo autenticado (Drawer com 5 itens + Stacks em Início e Favoritos) | `src/navigation/RootNavigator.js`, `App.js` |
| Consumo de API com busca, filtro e carregamento | Listagem em `FlatList`, busca com debounce, filtro por grupo taxonômico, `ActivityIndicator`, erro com nova tentativa e tela de detalhes | `src/services/api.js`, `src/screens/DashboardScreen.js`, `src/screens/DetalhesScreen.js` |
| Firebase Authentication | Cadastro (com `displayName` e documento inicial), login, logout, persistência com `AsyncStorage` no mobile e erros traduzidos | `firebaseConfig.js`, `src/services/authService.js`, `src/screens/LoginScreen.js`, `src/screens/RegistroScreen.js` |
| Cloud Firestore e regras de segurança | Perfil editável, favoritos em tempo real (`onSnapshot`), histórico do diário e regras por `uid` | `src/services/firestoreService.js`, `firestore.rules`, `src/screens/FavoritosScreen.js`, `src/screens/PerfilScreen.js`, `src/screens/DiarioScreen.js` |
| Diário de observação | Formulário com 4 inputs, 2 pickers, 2 sliders, 2 switches, 2 botões e histórico persistido no Firestore | `src/screens/DiarioScreen.js` |
| Catálogo local de biomas e animais | Seis biomas brasileiros e 12 animais com imagens locais e textos preservados | `src/data/biomas.js`, `src/screens/BiomaScreen.js`, `src/screens/AnimalScreen.js` |

## Estrutura de pastas

```text
├── App.js                        # Ponto de entrada com SafeAreaProvider, AuthProvider e NavigationContainer
├── firebaseConfig.js             # Inicialização do Firebase App, Auth (com persistência) e Firestore
├── firestore.rules               # Regras de segurança por usuário autenticado
├── CREDITS.md                    # Autores e licenças das 18 imagens locais
├── assets/                       # Imagens locais dos biomas e animais + ícones do app
├── docs/
│   └── prints/                   # Pasta reservada para capturas de tela do aplicativo
└── src/
    ├── components/               # CampoTexto, CardDestaque, CardInfo, Foto, ItemLista, Loading, cores
    ├── data/                     # biomas.js (dados locais e require() das imagens)
    ├── hooks/                    # useAuth, useDebounce, useFavoritos, useFetch
    ├── navigation/               # RootNavigator.js (AuthStack, AppDrawer, InicioStack, FavoritosStack)
    ├── screens/                  # Login, Registro, Dashboard, Bioma, Animal, Detalhes, Favoritos, Diario, Perfil
    └── services/                 # api.js, authService.js, firestoreService.js
```

## API utilizada e endpoints

Os dados dinâmicos da fauna brasileira são obtidos sem chave na **iNaturalist API v1**:

- **Espécies observadas no Brasil (`place_id=6878`):**  
  `GET https://api.inaturalist.org/v1/observations/species_counts?place_id=6878&locale=pt-BR&per_page=20` (aceita `taxon_id` para filtrar por grupo: Aves `3`, Mamíferos `40151`, Répteis `26036`, Anfíbios `20978`).
- **Busca por nome:**  
  `GET https://api.inaturalist.org/v1/taxa?q={termo}&locale=pt-BR&per_page=20` (com filtro opcional `taxon_id`).
- **Detalhes da espécie:**  
  `GET https://api.inaturalist.org/v1/taxa/{id}?locale=pt-BR` (tags HTML de `wikipedia_summary` são removidas antes da exibição).

## Modelo de dados no Firestore

- **`users/{uid}`** — documento de perfil do usuário:
  - `nome` (`string`): nome exibido no perfil e no menu lateral
  - `email` (`string`): e-mail da conta
  - `notificacoes` (`boolean`): preferência de receber dicas de conservação
  - `criadoEm` (`timestamp`): data de criação da conta
- **`users/{uid}/favoritos/{id}`** — espécies favoritadas:
  - `id` (`string`): identificador da espécie
  - `nome` (`string`): nome popular
  - `nomeCientifico` (`string`): nome científico
  - `foto` (`string | null`): URL da foto (ou `null` quando item do catálogo local)
  - `origem` (`"api" | "local"`): origem do registro
- **`users/{uid}/diario/{registroId}`** — registros enviados no Diário:
  - `name`, `email`, `city`, `observation` (`string`)
  - `favoriteBiome`, `favoriteAnimal` (`string`)
  - `sightings`, `rating` (`number`)
  - `visited`, `conservationTips` (`boolean`)
  - `criadoEm` (`timestamp`): data/hora do envio (`serverTimestamp()`)

## Como configurar o Firebase

1. Acesse o [Console do Firebase](https://console.firebase.google.com/) e crie um novo projeto.
2. Em **Authentication → Sign-in method**, ative o provedor **E-mail/senha**.
3. Em **Firestore Database**, crie o banco de dados e, na aba **Regras**, publique o conteúdo do arquivo `firestore.rules` deste repositório (que restringe leitura e escrita ao próprio `request.auth.uid`).
4. Em **Configurações do projeto → Seus apps**, registre um app Web e copie o objeto `firebaseConfig`.

## Como rodar o projeto

1. Instale as dependências (requer Node.js e npm):
   ```bash
   npm install
   ```
2. Preencha `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId` e `appId` no arquivo `firebaseConfig.js`.
3. Inicie o servidor de desenvolvimento Expo:
   ```bash
   npx expo start
   ```
4. Escaneie o QR Code com o aplicativo **Expo Go** no celular ou abra no emulador/navegador (`w` para web).

## Telas

Capturas sugeridas para salvar na pasta `docs/prints/`:

- `docs/prints/01-login.png` — Tela de Login (`LoginScreen`)
- `docs/prints/02-registro.png` — Tela de Cadastro (`RegistroScreen`)
- `docs/prints/03-dashboard.png` — Tela Inicial com biomas e espécies da API (`DashboardScreen`)
- `docs/prints/04-bioma.png` — Detalhes de um Bioma (`BiomaScreen`)
- `docs/prints/05-animal.png` — Ficha de um Animal local (`AnimalScreen`)
- `docs/prints/06-detalhes-api.png` — Detalhes de espécie da API e botão Favoritar (`DetalhesScreen`)
- `docs/prints/07-favoritos.png` — Lista de Favoritos (`FavoritosScreen`)
- `docs/prints/08-diario.png` — Formulário e histórico do Diário (`DiarioScreen`)
- `docs/prints/09-perfil.png` — Tela de Perfil (`PerfilScreen`)
- `docs/prints/10-drawer.png` — Menu lateral customizado (`RootNavigator`)

## Créditos das imagens

As 18 fotografias locais dos biomas e animais foram obtidas no Wikimedia Commons; fontes, autores e licenças estão detalhados em [CREDITS.md](CREDITS.md).

## Fontes dos dados

- **Espécies dinâmicas:** [iNaturalist API v1](https://api.inaturalist.org/v1/docs/) (`place_id=6878`, Brasil).
- **Biomas e delimitações:** [IBGE — Biomas e Sistema Costeiro-Marinho do Brasil](https://www.ibge.gov.br/apps/biomas/), edição/revisão dos limites de 2025.
- **Categorias globais de conservação:** [Lista Vermelha da IUCN](https://www.iucnredlist.org/), consultada em 17/10/2026:
  - [Panthera onca — onça-pintada](https://www.iucnredlist.org/species/15953/123791436) (avaliação 2016)
  - [Inia geoffrensis — boto-cor-de-rosa](https://www.iucnredlist.org/species/10831/50358152) (avaliação 2018)
  - [Chrysocyon brachyurus — lobo-guará](https://www.iucnredlist.org/species/4819/88135664) (avaliação 2015; precisa atualização)
  - [Myrmecophaga tridactyla — tamanduá-bandeira](https://www.iucnredlist.org/species/14224/210444314) (avaliação 2024)
  - [Leontopithecus rosalia — mico-leão-dourado](https://www.iucnredlist.org/species/11506/192327291) (avaliação 2015; precisa atualização)
  - [Ramphastos toco — tucano-toco](https://www.iucnredlist.org/species/22682164/281011279) (avaliação 2025)
  - [Cyanopsitta spixii — ararinha-azul](https://www.iucnredlist.org/species/22685533/153022606) (avaliação 2019)
  - [Tolypeutes tricinctus — tatu-bola-da-caatinga](https://www.iucnredlist.org/species/21975/47443455) (avaliação 2013; precisa atualização)
  - [Caiman yacare — jacaré-do-pantanal](https://www.iucnredlist.org/species/46586/3009881) (avaliação 2019)
  - [Jabiru mycteria — tuiuiú](https://www.iucnredlist.org/species/22697710/163624043) (avaliação 2019)
  - [Vanellus chilensis — quero-quero](https://www.iucnredlist.org/species/22694075/163620949) (avaliação 2019)
  - [Ozotoceros bezoarticus — veado-campeiro](https://www.iucnredlist.org/species/15803/22160030) (avaliação 2015; precisa atualização)
