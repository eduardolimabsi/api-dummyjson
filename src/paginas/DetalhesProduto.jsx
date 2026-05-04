import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './DetalhesProduto.css'

function DetalhesProduto() {
  const { id } = useParams()
  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [imagemSelecionada, setImagemSelecionada] = useState(0)

  // buscar detalhes do produto pelo id
  useEffect(() => {
    setCarregando(true)
    setErro(null)

    fetch(`https://dummyjson.com/products/${id}`)
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error('Produto não encontrado')
        }
        return resposta.json()
      })
      .then(dados => {
        setProduto(dados)
        setCarregando(false)
      })
      .catch(err => {
        setErro('Não foi possível carregar o produto.')
        setCarregando(false)
        console.log('Erro:', err)
      })
  }, [id])

  // mostra loading
  if (carregando) {
    return (
      <div className="carregando-container">
        <div className="spinner"></div>
        <p>Carregando produto...</p>
      </div>
    )
  }

  // mostra erro
  if (erro) {
    return (
      <div className="erro-container">
        <p>{erro}</p>
        <Link to="/" className="btn-voltar">Voltar para a loja</Link>
      </div>
    )
  }

  // se nao tem produto
  if (!produto) return null

  // calcula o preco com desconto
  const precoComDesconto = (produto.price - (produto.price * produto.discountPercentage / 100)).toFixed(2)

  return (
    <div className="detalhes-pagina">
      <Link to="/" className="link-voltar">← Voltar para a lista</Link>

      <div className="detalhes-container">
        {/* lado esquerdo - imagens */}
        <div className="detalhes-imagens">
          <div className="imagem-principal-container">
            <img
              src={produto.images[imagemSelecionada] || produto.thumbnail}
              alt={produto.title}
              className="imagem-principal"
            />
          </div>
          {produto.images.length > 1 && (
            <div className="miniaturas">
              {produto.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${produto.title} - imagem ${index + 1}`}
                  className={`miniatura ${index === imagemSelecionada ? 'ativa' : ''}`}
                  onClick={() => setImagemSelecionada(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* lado direito - informacoes */}
        <div className="detalhes-info">
          <span className="detalhe-categoria">{produto.category}</span>
          <h1 className="detalhe-titulo">{produto.title}</h1>

          {produto.brand && (
            <p className="detalhe-marca">Marca: <strong>{produto.brand}</strong></p>
          )}

          <div className="detalhe-avaliacao">
            <span className="nota-detalhe">{produto.rating} / 5</span>
          </div>

          <div className="detalhe-precos">
            <span className="preco-original">R$ {produto.price.toFixed(2)}</span>
            <span className="preco-desconto">R$ {precoComDesconto}</span>
            <span className="tag-desconto">
              -{Math.round(produto.discountPercentage)}% DESCONTO
            </span>
          </div>

          <p className="detalhe-descricao">{produto.description}</p>

          <div className="detalhe-infos-extras">
            <div className="info-item">
              <span className="info-label">Disponibilidade</span>
              <span className={`info-valor ${produto.availabilityStatus === 'In Stock' ? 'em-estoque' : 'sem-estoque'}`}>
                {produto.availabilityStatus === 'In Stock' ? 'Em estoque' : 'Indisponível'}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Estoque</span>
              <span className="info-valor">{produto.stock} unidades</span>
            </div>
            <div className="info-item">
              <span className="info-label">Envio</span>
              <span className="info-valor">{produto.shippingInformation}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Garantia</span>
              <span className="info-valor">{produto.warrantyInformation}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Devolução</span>
              <span className="info-valor">{produto.returnPolicy}</span>
            </div>
          </div>

          {produto.tags && produto.tags.length > 0 && (
            <div className="detalhe-tags">
              {produto.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* secao de avaliacoes */}
      {produto.reviews && produto.reviews.length > 0 && (
        <div className="secao-avaliacoes">
          <h2 className="avaliacoes-titulo">Avaliações dos clientes</h2>
          <div className="lista-avaliacoes">
            {produto.reviews.map((avaliacao, index) => (
              <div key={index} className="card-avaliacao">
                <div className="avaliacao-header">
                  <strong className="avaliacao-nome">{avaliacao.reviewerName} </strong>
                  <span className="avaliacao-estrelas">
                    {avaliacao.rating} / 5
                  </span>
                </div>
                <p className="avaliacao-comentario">{avaliacao.comment}</p>
                <span className="avaliacao-data">
                  {new Date(avaliacao.date).toLocaleDateString('pt-BR')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DetalhesProduto
