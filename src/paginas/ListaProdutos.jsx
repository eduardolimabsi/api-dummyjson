import { useState, useEffect } from 'react'
import CardProduto from '../componentes/CardProduto'
import './ListaProdutos.css'

function ListaProdutos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [busca, setBusca] = useState('')
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('')
  const [categorias, setCategorias] = useState([])

  // buscar as categorias quando o componente montar
  // so vamos mostrar essas categorias no filtro
  const categoriasFiltradas = [
    'beauty', 'fragrances', 'furniture', 'groceries',
    'laptops', 'smartphones', 'sunglasses', 'tops'
  ]

  useEffect(() => {
    setCategorias(categoriasFiltradas)
  }, [])

  // buscar produtos (muda conforme busca ou categoria)
  useEffect(() => {
    setCarregando(true)
    setErro(null)

    let url = 'https://dummyjson.com/products?limit=12'

    if (busca.trim() !== '') {
      url = `https://dummyjson.com/products/search?q=${busca}&limit=12`
    } else if (categoriaSelecionada !== '') {
      url = `https://dummyjson.com/products/category/${categoriaSelecionada}?limit=30`
    }

    fetch(url)
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error('Erro na requisição')
        }
        return resposta.json()
      })
      .then(dados => {
        setProdutos(dados.products)
        setCarregando(false)
      })
      .catch(err => {
        setErro('Não foi possível carregar os produtos. Tente novamente.')
        setCarregando(false)
        console.log('Erro:', err)
      })
  }, [busca, categoriaSelecionada])

  // funcao pra lidar com a busca
  function handleBusca(evento) {
    setBusca(evento.target.value)
    setCategoriaSelecionada('') // limpa categoria ao buscar
  }

  // funcao pra lidar com a categoria
  function handleCategoria(evento) {
    setCategoriaSelecionada(evento.target.value)
    setBusca('') // limpa busca ao filtrar categoria
  }

  return (
    <div className="lista-produtos-pagina">
      <div className="lista-header">
        <h1 className="lista-titulo">Nossos Produtos</h1>
        <p className="lista-subtitulo">Encontre os melhores produtos com os melhores preços</p>
      </div>

      <div className="filtros-container">
        <div className="campo-busca">
          <svg className="icone-busca" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#888" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={busca}
            onChange={handleBusca}
            className="input-busca"
          />
        </div>

        <select
          value={categoriaSelecionada}
          onChange={handleCategoria}
          className="select-categoria"
        >
          <option value="">Todas as categorias</option>
          {categorias.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {carregando && (
        <div className="carregando-container">
          <div className="spinner"></div>
          <p>Carregando produtos...</p>
        </div>
      )}

      {erro && (
        <div className="erro-container">
          <p>{erro}</p>
        </div>
      )}

      {!carregando && !erro && produtos.length === 0 && (
        <div className="sem-resultados">
          <p>Nenhum produto encontrado.</p>
        </div>
      )}

      {!carregando && !erro && produtos.length > 0 && (
        <>
          <p className="total-resultados">
            {produtos.length} produto(s) encontrado(s)
          </p>
          <div className="grid-produtos">
            {produtos.map(produto => (
              <CardProduto key={produto.id} produto={produto} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default ListaProdutos
