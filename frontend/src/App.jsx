import carros from './data/carros'
import CardCarro from './CardCarro'
import './App.css'

function App() {
  return (
    <div>
      <h1>Loja de Carros</h1>

      <div className="grid">
        {carros.map((carro) => (
          <CardCarro key={carro.id} carro={carro} />
        ))}
      </div>
    </div>
  )
}

export default App