# API REST — Gestão de Alunos

API REST desenvolvida em Node.js/Express para gerenciamento de alunos, com autenticação via JWT, upload de fotos e persistência em banco relacional via Sequelize ORM.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=flat&logo=sequelize&logoColor=white)
![MariaDB](https://img.shields.io/badge/MariaDB-003545?style=flat&logo=mariadb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)

## ✨ Funcionalidades

- Cadastro, autenticação e gerenciamento de usuários (CRUD)
- Cadastro e gerenciamento de alunos (CRUD)
- Autenticação stateless via **JWT**, com senhas protegidas por **bcrypt**
- Upload de foto do aluno (**Multer**), com validação de tipo de arquivo (PNG/JPG)
- Rotas protegidas por middleware de autenticação
- Migrations e seeds versionadas com **Sequelize CLI**
- Build de produção via **Sucrase** (permite usar `import`/`export` sem configurar `type: module`)

## 🏗️ Arquitetura

O projeto segue o padrão **MVC**, organizado da seguinte forma:

```
src/
├── app.js              # configuração do Express (middlewares e rotas)
├── server.js            # ponto de entrada, inicia o servidor
├── config/               # configuração de banco, upload e app
├── controllers/          # regras de negócio de cada recurso
├── database/              # conexão e inicialização dos models
│   ├── migrations/          # versionamento do schema do banco
│   └── seeds/                # dados iniciais
├── middlewares/            # ex.: autenticação (loginRequired)
├── models/                  # entidades Sequelize (User, Aluno, Foto)
└── routes/                   # definição dos endpoints
```

## 🔐 Autenticação

O fluxo de autenticação funciona assim:

1. O usuário envia `email` e `password` para `POST /tokens`.
2. A senha é validada com `bcrypt` contra o hash salvo no banco.
3. Se válida, a API retorna um **token JWT**, assinado com `TOKEN_SECRET` e com expiração configurável.
4. Esse token deve ser enviado no header `Authorization: Bearer <token>` nas rotas protegidas.
5. O middleware `loginRequired` valida o token em toda requisição a uma rota protegida.

## 📍 Rotas da API

| Método | Rota           | Autenticação | Descrição                          |
|--------|----------------|:-------------:|-------------------------------------|
| GET    | `/`            | não           | Rota de health-check                |
| POST   | `/tokens`      | não           | Login — gera o token JWT             |
| POST   | `/users`       | não           | Cria um novo usuário                 |
| PUT    | `/users`       | sim           | Atualiza o usuário autenticado       |
| DELETE | `/users`       | sim           | Remove o usuário autenticado         |
| GET    | `/alunos`      | não           | Lista todos os alunos                |
| GET    | `/alunos/:id`  | não           | Detalha um aluno                     |
| POST   | `/alunos`      | sim           | Cria um novo aluno                   |
| PUT    | `/alunos/:id`  | sim           | Atualiza um aluno                    |
| DELETE | `/alunos/:id`  | sim           | Remove um aluno                      |
| POST   | `/fotos`       | sim           | Faz upload da foto de um aluno       |

## 🚀 Como rodar localmente

**Pré-requisitos:** Node.js e um servidor MariaDB/MySQL rodando.

```bash
# 1. Clone o repositório
git clone https://github.com/thiagonobrega04/api_rest.git
cd api_rest

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# preencha o .env com as credenciais do seu banco local

# 4. Rode as migrations para criar as tabelas
npx sequelize-cli db:migrate

# (opcional) popule o banco com dados iniciais
npx sequelize-cli db:seed:all

# 5. Suba o servidor em modo desenvolvimento
npm run dev
```

O servidor sobe na porta definida em `APP_PORT` no seu `.env`.

## 🧪 Testando os endpoints

Recomendado usar o [Insomnia](https://insomnia.rest/) ou [Postman](https://www.postman.com/) para testar as rotas — comece criando um usuário em `POST /users`, depois autentique em `POST /tokens` para obter o token e testar as rotas protegidas.

## ☁️ Deploy

A aplicação roda em uma VM na Google Cloud Platform, com deploy automatizado via script (`deploy.sh`) que builda o projeto, envia o código via Git e reinicia o processo em produção gerenciado pelo **PM2**.

## 🛠️ Tecnologias

Node.js · Express 5 · Sequelize · MariaDB · JWT (jsonwebtoken) · bcryptjs · Multer · Helmet · CORS · Sucrase · Nodemon · PM2

---

Desenvolvido por [Thiago Nóbrega](https://www.linkedin.com/in/thiagonóbrega-04b124263) como parte da transição de carreira para desenvolvimento Full Stack.
