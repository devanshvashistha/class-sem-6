function Card({ image, name, email, width, height }) {
  return (
    <div>
      <img
        src={image}
        alt="card"
        style={{
          width: width,
          height: height,
        }}
      />
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  )
}

export default Card
