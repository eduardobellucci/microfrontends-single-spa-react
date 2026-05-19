# Microfrontends com Single SPA e React

Projeto prático desenvolvido para estudar arquitetura de Microfrontends utilizando Single SPA, React e Webpack.

## Arquitetura do Projeto

A aplicação foi dividida em múltiplos microfrontends independentes, todos orquestrados por um root-config utilizando Single SPA.

## Estrutura dos Microfrontends

### 1. react-single
Microfrontend simples criado para entender a estrutura básica do Single SPA e o ciclo de vida dos apps.

### 2. react-multiples
Microfrontend utilizando React Router DOM para criar rotas internas como Home, About e Contact.

### 3. react-lazy
Microfrontend utilizando Lazy Loading e Code Splitting para carregar páginas sob demanda utilizando React.lazy e Suspense.

### 4. react-route
Microfrontend responsável por comunicação entre aplicações utilizando CustomEvents.

### 5. react-parcel
Parcel utilizado dentro de outro microfrontend para renderização independente de partes da interface.

### 6. utils
Utility Module utilizado para compartilhar funções entre microfrontends e parcels.

Funções utilizadas:
- emitEvent
- listenEvent

### 7. react-header
Navbar compartilhada carregada globalmente entre os microfrontends.

### root-config
Responsável por:
- registrar os microfrontends
- controlar rotas
- carregar aplicações
- definir activeWhen
- orquestrar toda aplicação

---

# Conceitos aplicados

- Microfrontends
- Single SPA
- Import Maps
- Lifecycles
- React Router DOM
- BrowserRouter basename
- Parcels
- CustomEvents
- Utility Modules
- Lazy Loading
- Code Splitting
- Suspense
- Webpack Externals
- Compartilhamento de dependências
- Arquitetura desacoplada

---

# Tecnologias

- React
- Webpack
- Single SPA
- Babel
- React Router DOM
- JavaScript

---

# Objetivo

O objetivo do projeto foi entender como aplicações frontend podem ser divididas em múltiplos microfrontends independentes, permitindo desenvolvimento e deploy desacoplados dentro de uma única aplicação principal.

---

# Aprendizados

Durante o desenvolvimento foram estudados conceitos como:

- orquestração de microfrontends
- comunicação entre aplicações
- compartilhamento de dependências
- gerenciamento de rotas
- lazy loading
- utilização de parcels
- arquitetura frontend escalável
