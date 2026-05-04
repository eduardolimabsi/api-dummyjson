import { Link } from 'react-router-dom'
import './Cabecalho.css'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <Link to="/" className="cabecalho-logo">
          Loja Dummy
        </Link>
        <nav className="cabecalho-nav">
          <Link to="/" className="cabecalho-link">Início</Link>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
