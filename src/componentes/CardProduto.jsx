import { Link } from 'react-router-dom'
import './CardProduto.css'

function CardProduto({ produto }) {
  return (
    <Link to={`/produto/${produto.id}`} className="card-produto">
      <div className="card-imagem-container">
        <img
          src={produto.thumbnail}
          alt={produto.title}
          className="card-imagem"
        />
        {produto.discountPercentage > 10 && (
          <span className="card-desconto">
            -{Math.round(produto.discountPercentage)}%
          </span>
        )}
      </div>
      <div className="card-info">
        <p className="card-categoria">{produto.category}</p>
        <h3 className="card-titulo">{produto.title}</h3>
        <div className="card-avaliacao">
          <span className="nota">{produto.rating.toFixed(1)} / 5</span>
        </div>
        <div className="card-preco-area">
          <span className="card-preco">R$ {produto.price.toFixed(2)}</span>
        </div>
      </div>
    </Link>
  )
}

export default CardProduto
