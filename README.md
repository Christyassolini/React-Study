<div align="center">

```
██████╗ ███████╗ █████╗  ██████╗████████╗
██╔══██╗██╔════╝██╔══██╗██╔════╝╚══██╔══╝
██████╔╝█████╗  ███████║██║        ██║
██╔══██╗██╔══╝  ██╔══██║██║        ██║
██║  ██║███████╗██║  ██║╚██████╗   ██║
╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝   ╚═╝
```

# ⚛️ Estudos em React.js

> *Uma jornada de aprendizado pela biblioteca mais popular do ecossistema JavaScript.*

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Status](https://img.shields.io/badge/Status-Em%20Progresso-orange?style=for-the-badge)](.)

</div>

---

## 📖 Sobre este Repositório

Este repositório reúne meus estudos, experimentos e projetos práticos desenvolvidos ao longo da minha jornada aprendendo **React.js**. O objetivo é construir uma base sólida, do básico ao avançado, documentando cada etapa do processo.

---


## 🛣️ Roadmap de Estudos

### Fase 1 — Fundamentos
- [x] JSX e renderização
- [x] Componentes funcionais
- [x] Props e composição
- [x] State com `useState`
- [ ] Listas e renderização condicional
- [ ] Eventos e formulários

### Fase 2 — Hooks
- [ ] `useEffect` e ciclo de vida
- [ ] `useContext` e Context API
- [ ] `useRef` e manipulação do DOM
- [ ] `useReducer` para estados complexos
- [ ] `useMemo` e `useCallback` (otimização)
- [ ] Criação de Hooks customizados

### Fase 3 — Ecossistema React
- [ ] React Router DOM
- [ ] Consumo de APIs REST
- [ ] React Query / TanStack Query
- [ ] Gerenciamento de estado global (Zustand / Redux Toolkit)

### Fase 4 — Boas Práticas & Avançado
- [ ] Padrões de componentes
- [ ] Testes com Vitest + React Testing Library
- [ ] Performance e otimização
- [ ] TypeScript com React

---

## 🧰 Tecnologias & Ferramentas

| Ferramenta | Descrição |
|---|---|
| ⚛️ **React 18+** | Biblioteca principal de UI |
| ⚡ **Vite** | Bundler e dev server ultrarrápido |
| 🎨 **CSS Modules / Tailwind** | Estilização de componentes |
| 🔀 **React Router DOM** | Roteamento client-side |
| 🌐 **Axios / Fetch** | Consumo de APIs |
| 🐻 **Zustand** | Gerenciamento de estado leve |
| 🧪 **Vitest** | Testes unitários |
| 📦 **npm / pnpm** | Gerenciamento de pacotes |

---

## 🚀 Como Executar os Projetos

Cada pasta de projeto possui seu próprio `package.json`. Para rodar qualquer um deles:

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/react-estudos.git

# 2. Entre na pasta do projeto desejado
cd react-estudos/06-projetos/todo-list

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

> **Requisitos:** Node.js `18+` e npm `9+`

---

## 💡 Anotações & Aprendizados

<details>
<summary><strong>📌 O que é o React?</strong></summary>

React é uma biblioteca JavaScript para construção de interfaces de usuário baseada em **componentes reutilizáveis**. Utiliza um **Virtual DOM** para atualizar a UI de forma eficiente, re-renderizando apenas o que foi alterado.

</details>

<details>
<summary><strong>📌 Quando usar useEffect?</strong></summary>

`useEffect` é usado para lidar com **efeitos colaterais** em componentes funcionais: chamadas de API, manipulação direta do DOM, subscriptions, timers, etc. Ele é executado após cada renderização por padrão, mas pode ser controlado pelo array de dependências.

</details>

<details>
<summary><strong>📌 Diferença entre estado e props</strong></summary>

- **Props**: dados passados de um componente **pai para filho**. São imutáveis dentro do componente filho.
- **State**: dados gerenciados **internamente** pelo componente. Quando o estado muda, o componente re-renderiza.

</details>

---

## 📚 Recursos de Estudo

- 📘 [Documentação Oficial do React](https://react.dev/)
- 🎬 [React - The Full Course (Fireship)](https://www.youtube.com/@Fireship)
- 📖 [The Road to React — Robin Wieruch](https://www.roadtoreact.com/)
- 🛠️ [React Patterns](https://reactpatterns.com/)
- 🧠 [Josh W. Comeau — CSS for React Devs](https://www.joshwcomeau.com/)

---

## 📈 Progresso Geral

```
Fundamentos    ████████░░  80%
Hooks          ████░░░░░░  40%
Ecossistema    ██░░░░░░░░  20%
Avançado       ░░░░░░░░░░   0%
```

---

<div align="center">

*"A melhor forma de aprender é construindo."*

</div>
