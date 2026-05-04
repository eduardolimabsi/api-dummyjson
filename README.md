# LojaOnline - Produtos

Projeto feito em ReactJS que consome a API DummyJSON (https://dummyjson.com/docs) para listar e detalhar produtos.

## Como rodar

```bash
npm install
npm run dev
```

## Tecnologias

- React
- React Router DOM
- Vite
- CSS

## Funcionalidades

- Listagem de produtos com busca e filtro por categoria
- Pagina de detalhes do produto com imagens, precos, informacoes e avaliacoes
- Navegacao entre paginas usando React Router

## API utilizada

DummyJSON - https://dummyjson.com/docs/products

Rotas utilizadas:
- GET /products - lista todos os produtos
- GET /products/:id - busca um produto pelo id
- GET /products/search?q= - busca produtos por nome
- GET /products/category-list - lista as categorias
- GET /products/category/:categoria - filtra por categoria
