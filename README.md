<h1 align="center"> Aplicação React - Cadastro de usuários </h1>

Repositório dedicado ao projeto desenvolvido para estudos de React.

A aplicação possui um design simples e intuitivo, que realiza o CRUD (create-read-update-delete) de usuários no sistema. O maior desafio desse projeto (pra mim) foi desenvolver a API em node.js e fazer com que a mesma se comunicasse corretamente com o FrontEnd. 

<h2>Como rodar a aplicação: </h2>
Após baixar a aplicação, deve-se realizar os passos abaixo:

1º - Instalar as dependências tanto do React (Vite, node.js, e axios) quanto da API (node.js e Prisma)

2º - Na API, após realizar o download das dependências, adicionar a URL do banco de dados no arquivo .env corretamente. No meu caso foi usado o mongoDB mas o prisma tem suporte pra vários outros bancos.

3º - Rodar a API (BackEnd) com o comando:
        node --watch server.js

4º - Rodar a Aplicação React (FrontEnd) com o comando:
        npm run dev


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
