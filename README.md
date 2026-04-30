# 📦 Sistema de Estoque e Almoxarifado

API REST com Node.js + Express + MySQL com 3 CRUDs conectados.

## Entidades
- **Fornecedores** — cadastro de fornecedores
- **Produtos** — produtos vinculados a fornecedores
- **Movimentações** — entradas e saídas que atualizam o estoque automaticamente

## Estrutura
```
estoque/
├── sql/
│   └── schema.sql         # Script do banco de dados
├── src/
│   ├── config/
│   │   └── db.js          # Conexão MySQL
│   ├── controllers/
│   │   ├── fornecedorController.js
│   │   ├── produtoController.js
│   │   └── movimentacaoController.js
│   ├── routes/
│   │   ├── fornecedores.js
│   │   ├── produtos.js
│   │   └── movimentacoes.js
│   └── app.js
├── .env.example
└── package.json
```

## Como rodar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar o banco
```bash
# Copie o .env.example
cp .env.example .env
# Edite com suas credenciais MySQL
```

### 3. Criar o banco de dados
```bash
mysql -u root -p < sql/schema.sql
```

### 4. Iniciar o servidor
```bash
npm run dev   # desenvolvimento
npm start     # produção
```

---

## Rotas da API

### Fornecedores `/api/fornecedores`
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/fornecedores` | Listar todos |
| GET | `/api/fornecedores/:id` | Buscar por ID |
| POST | `/api/fornecedores` | Criar |
| PUT | `/api/fornecedores/:id` | Atualizar |
| DELETE | `/api/fornecedores/:id` | Deletar |

**Body POST/PUT:**
```json
{
  "nome": "Fornecedor ABC",
  "cnpj": "00.000.000/0001-00",
  "telefone": "(47) 99999-9999",
  "email": "contato@abc.com",
  "endereco": "Rua X, 123"
}
```

---

### Produtos `/api/produtos`
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/produtos` | Listar todos |
| GET | `/api/produtos/:id` | Buscar por ID |
| POST | `/api/produtos` | Criar |
| PUT | `/api/produtos/:id` | Atualizar |
| DELETE | `/api/produtos/:id` | Deletar |

**Body POST/PUT:**
```json
{
  "nome": "Parafuso M6",
  "descricao": "Parafuso sextavado M6x20",
  "preco": 0.50,
  "quantidade_estoque": 500,
  "fornecedor_id": 1
}
```

---

### Movimentações `/api/movimentacoes`
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/movimentacoes` | Listar todas |
| GET | `/api/movimentacoes/:id` | Buscar por ID |
| POST | `/api/movimentacoes` | Registrar entrada/saída |
| PUT | `/api/movimentacoes/:id` | Atualizar observação |
| DELETE | `/api/movimentacoes/:id` | Deletar |

**Body POST:**
```json
{
  "produto_id": 1,
  "tipo": "entrada",
  "quantidade": 100,
  "observacao": "Compra do mês"
}
```
> `tipo` aceita: `"entrada"` ou `"saida"`  
> Saída com quantidade maior que o estoque retorna erro 400.




Tecnologias utilizadas

Backend: Node.js + Express
Banco de dados: MySQL
Frontend: HTML, CSS e JavaScript puro (sem frameworks)


Estrutura do projeto
estoque-almoxarifado/
├── public/
│   └── index.html        # Frontend completo
├── src/
│   ├── config/
│   │   └── db.js         # Conexao com o MySQL via pool
│   ├── controllers/
│   │   ├── fornecedorController.js
│   │   ├── produtoController.js
│   │   └── movimentacaoController.js
│   ├── routes/
│   │   ├── fornecedores.js
│   │   ├── produtos.js
│   │   └── movimentacoes.js
│   └── app.js            # Entrada da aplicacao
├── sql/
│   └── schema.sql        # Script de criacao do banco
├── .env                  # Variaveis de ambiente (credenciais)
└── package.json

Banco de dados — 3 tabelas conectadas

fornecedores — armazena dados dos fornecedores (nome, CNPJ, telefone, email, endereco)
produtos — vinculado a fornecedores via fornecedor_id (chave estrangeira)
movimentacoes — vinculado a produtos via produto_id, registra entradas e saidas e atualiza o estoque automaticamente


3 CRUDs completos
Cada entidade tem as 5 operacoes:
MetodoRotaAcaoGET/api/fornecedoresListar todosGET/api/fornecedores/:idBuscar por IDPOST/api/fornecedoresCriarPUT/api/fornecedores/:idAtualizarDELETE/api/fornecedores/:idExcluir
O mesmo padrao se repete para /api/produtos e /api/movimentacoes.

Validacoes no frontend

Nome: obrigatorio, minimo 2 caracteres
CNPJ: obrigatorio, 14 digitos, mascara automatica, rejeita sequencias repetidas
Telefone: opcional, mascara automatica, valida 10 ou 11 digitos
Email: opcional, valida formato
Preco: obrigatorio, entre R$ 0 e R$ 999.999,99
Quantidade: obrigatorio, nao pode ser negativa
Validacao em tempo real ao digitar + no momento de salvar
Modal de confirmacao customizado antes de excluir qualquer registro


Funcionalidades extras

Dashboard com contadores de fornecedores, produtos, entradas e saidas do dia
Estoque atualizado automaticamente a cada movimentacao
Saida bloqueada se quantidade for maior que o estoque disponivel
Indicador visual de estoque baixo (vermelho quando menor ou igual a 10)
Interface responsiva com menu lateral que vira drawer no celular
Contador de caracteres nos campos de texto
Notificacoes de sucesso e erro (toast)