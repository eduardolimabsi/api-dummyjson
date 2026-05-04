import { Routes, Route } from 'react-router-dom'
import ListaProdutos from './paginas/ListaProdutos'
import DetalhesProduto from './paginas/DetalhesProduto'
import Cabecalho from './componentes/Cabecalho'
import './App.css'

function App() {
  return (
    <div className="app">
      <Cabecalho />
      <main className="conteudo-principal">
        <Routes>
          <Route path="/" element={<ListaProdutos />} />
          <Route path="/produto/:id" element={<DetalhesProduto />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
