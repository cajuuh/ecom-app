<p align="center">
  <img src="./assets/banner.png" alt="Ecom Assessment Banner" width="100%" />
</p>

<h1 align="center">Ecom Assessment</h1>

<p align="center">
  Aplicação mobile de e-commerce desenvolvida em React Native com Expo, demonstrando um fluxo completo de catálogo, carrinho e checkout.
</p>

<p align="center">
  <img alt="React Native" src="https://img.shields.io/badge/React%20Native-0.83.4-61DAFB?logo=react&logoColor=white&style=flat-square" />
  <img alt="Expo" src="https://img.shields.io/badge/Expo-55.0.9-000020?logo=expo&logoColor=white&style=flat-square" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9.2-3178C6?logo=typescript&logoColor=white&style=flat-square" />
  <img alt="Zustand" src="https://img.shields.io/badge/Zustand-5.0.12-orange?style=flat-square" />
</p>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Como rodar](#como-rodar)
- [Arquitetura](#arquitetura)

---

## Sobre o projeto

O **Ecom Assessment** é uma aplicação mobile completa de e-commerce, construída com React Native e Expo. O app consome a [Fake Store API](https://fakestoreapi.com) para exibir produtos reais e implementa fluxos de login, catálogo, carrinho e checkout com pagamento simulado via WebView.

---

## Funcionalidades

- **Login** com validação de nome, e-mail e senha
- **Catálogo de produtos** em grid com busca por nome e categoria
- **Pull-to-refresh** na lista de produtos
- **Modal de detalhes** do produto com imagem, descrição e preço
- **Carrinho** com controle de quantidade, remoção e cálculo de frete
- **Checkout simulado** com formulário de pagamento em HTML/WebView
- **Tela de sucesso** após confirmação do pedido com limpeza automática do carrinho
- **Indicador de bateria** em tempo real (nível e status de carregamento)
- **Safe area** correta em Android e iOS via `useSafeAreaInsets`
- **Fechar modais** com toque fora da área de conteúdo

---

## Tecnologias

| Pacote | Versão | Uso |
|--------|--------|-----|
| `react-native` | 0.83.4 | Framework base |
| `expo` | 55.0.9 | Toolchain e build |
| `react` | 19.2.0 | UI |
| `typescript` | 5.9.2 | Tipagem estática |
| `zustand` | 5.0.12 | Estado global do carrinho |
| `axios` | 1.14.0 | Cliente HTTP |
| `react-native-safe-area-context` | 5.7.0 | Insets de safe area |
| `react-native-webview` | 13.16.1 | Checkout via HTML/WebView |
| `expo-battery` | 55.0.9 | Nível e estado de bateria |
| `expo-navigation-bar` | 55.0.9 | Cor da barra de navegação Android |
| `expo-system-ui` | 55.0.11 | Cor do background do sistema |

---

## Estrutura do projeto

```
EcomApp/
├── App.tsx                        # Raiz: SafeAreaProvider + auth gate
├── index.ts
├── assets/
│   ├── banner.png
│   └── icon.png
└── src/
    ├── components/
    │   ├── CartItemRow.tsx         # Linha de item no carrinho
    │   ├── CartItemRow.styles.ts
    │   ├── CartModal.tsx           # Modal do carrinho com resumo
    │   ├── CartModal.styles.ts
    │   ├── CheckoutModal.tsx       # Modal de checkout (WebView + fallback)
    │   ├── CheckoutModal.styles.ts
    │   ├── CheckoutMockHtml.ts     # HTML do formulário de pagamento
    │   ├── EmptyState.tsx          # Componente de estado vazio
    │   ├── ProductCard.tsx         # Card do produto no grid
    │   ├── ProductDetailsModal.tsx # Modal de detalhes do produto
    │   ├── ProductDetailsModal.styles.ts
    │   ├── StoreHeader.tsx         # Cabeçalho com perfil e carrinho
    │   └── StoreHeader.styles.ts
    ├── hooks/
    │   ├── useBatteryLevel.ts      # Nível e estado da bateria
    │   └── useProducts.ts          # Fetch, reload e refresh de produtos
    ├── screens/
    │   ├── LoginScreen.tsx         # Tela de login
    │   ├── StoreScreen.tsx         # Tela principal da loja
    │   └── StoreScreen.styles.ts
    ├── services/
    │   └── api.ts                  # Cliente axios + fetchProducts
    ├── store/
    │   └── cartStore.ts            # Zustand: addItem, decreaseItem, removeItem, clearCart
    ├── types/
    │   └── product.ts              # Product e CartItem
    └── utils/
        ├── battery.ts              # Formata texto de bateria
        └── currency.ts             # Formata BRL com Intl
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/) ou `npx expo`
- Android Studio / emulador Android **ou** Xcode / simulador iOS
- Conexão com a internet (a API de produtos é externa)

---

## Como rodar

**Instalar dependências:**

```bash
npm install
```

**Iniciar o Metro bundler:**

```bash
npx expo start
```

**Rodar no Android (emulador ou dispositivo):**

```bash
npm run android
# equivale a: expo run:android
```

**Rodar no iOS:**

```bash
npm run ios
# equivale a: expo run:ios
```

> O login não exige credenciais reais — qualquer nome (mín. 2 caracteres), e-mail com `@` e `.`, e senha com 6+ caracteres funcionam.

---

## Arquitetura

### Gerenciamento de estado

O carrinho é controlado globalmente com **Zustand** (`src/store/cartStore.ts`). As operações disponíveis são:

| Ação | Comportamento |
|------|---------------|
| `addItem(product)` | Adiciona ou incrementa quantidade |
| `decreaseItem(id)` | Decrementa; remove se quantidade for 1 |
| `removeItem(id)` | Remove o item diretamente |
| `clearCart()` | Limpa o carrinho após checkout |

### Safe area

Toda a aplicação usa `SafeAreaProvider` na raiz (`App.tsx`) e `useSafeAreaInsets` nas telas/modais que precisam de padding. O padrão aplicado é `paddingTop: insets.top + 10`, garantindo espaço correto em Android e iOS sem hardcode de valores por plataforma.

### Checkout

O fluxo de checkout usa um `<WebView>` que renderiza um HTML de pagamento gerado em `CheckoutMockHtml.ts`. A comunicação de finalização ocorre via `window.ReactNativeWebView.postMessage('FINISH_CHECKOUT')`. Em caso de erro de carregamento (`onError` / `onHttpError`), é exibida uma tela de fallback com o total e botão de conclusão manual.

### Frete

Calculado diretamente no `StoreScreen`:

```
subtotal < R$ 350 → frete = R$ 24,90
subtotal ≥ R$ 350 → frete grátis
```
