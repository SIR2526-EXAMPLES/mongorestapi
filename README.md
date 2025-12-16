# MongoDB REST API

API REST exemplo e básica (e incompleta) desenvolvida com Node.js, Express e MongoDB para gestão de dados académicos.

## Descrição

Este projeto implementa uma API REST que permite realizar operações CRUD (Create, Read, Update, Delete) numa base de dados MongoDB. A aplicação gere informações de alunos e cursos.

## Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express 5.x** - Framework web para Node.js
- **MongoDB 6.x** - Base de dados NoSQL
- **dotenv** - Gestão de variáveis de ambiente

## Pré-requisitos

- Node.js (versão 14 ou superior)
- MongoDB instalado localmente ou acesso a um cluster MongoDB
- npm ou yarn

## Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd mongorestapi
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:
   Crie um ficheiro `.env` na raiz do projeto com o seguinte conteúdo:

```env
PORT=3000
MONGO_URI=<sua-string-de-conexao-mongodb>
```

## Como Executar

Execute o servidor com o comando:

```bash
node server.js
```

O servidor estará disponível em `http://localhost:3000`

## Endpoints Disponíveis

### Root

- **GET** `/` - Retorna uma mensagem de boas-vindas
  - Resposta: `Hello, World!`

### Alunos

- **GET** `/alunos` - Lista todos os alunos

  - Resposta: Array com todos os alunos da base de dados
  - Exemplo de resposta:
    ```json
    [
      {
        "_id": "507f1f77bcf86cd799439011",
        "nome": "João Silva",
        "idade": 20
      }
    ]
    ```

- **DELETE** `/alunos/:id` - Remove um aluno pelo ID
  - Parâmetros: `id` - ObjectId do aluno
  - Resposta: Dados do aluno removido
  - Códigos de status:
    - `200` - Aluno removido com sucesso
    - `404` - Aluno não encontrado
    - `500` - Erro interno do servidor

## Estrutura da Base de Dados

A aplicação utiliza uma base de dados `academicso` com as seguintes coleções:

- **alunos** - Armazena informações dos alunos
- **cursos** - Armazena informações dos cursos

Podes alterar esta estrutira conforme necessário para o teu caso de uso.

## Estrutura do Projeto

```
mongorestapi/
├── server.js          # Ficheiro principal da aplicação
├── package.json       # Dependências e configurações do projeto
├── .env              # Variáveis de ambiente (não incluído no repositório)
└── README.md         # Documentação do projeto
```

## Segurança

- As credenciais e URIs de conexão devem ser armazenadas no ficheiro `.env`
- Nunca faça commit do ficheiro `.env` no repositório
