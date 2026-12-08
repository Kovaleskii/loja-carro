function CardCarro({ carro }) {
  return (
    <div className="card">
      <img src={carro.imagem} alt={`${carro.marca} ${carro.modelo}`} />

      <div className="card-corpo">
        <h2>{carro.marca} {carro.modelo}</h2>
        <p className="versao">{carro.versao}</p>

        <p className="preco">
          {carro.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </p>

        <p className="specs">
          {carro.ano} · {carro.km.toLocaleString("pt-BR")} km · {carro.cambio}
        </p>
      </div>
    </div>
  )
}

export default CardCarro