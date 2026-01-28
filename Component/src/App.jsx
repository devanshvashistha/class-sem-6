import { useState } from 'react'
import './App.css'
import Card from './Component/Card'

function App() {
  const [size, setSize] = useState(150)

  const increaseSize = () => setSize(size + 20)
  const decreaseSize = () => {
    if (size > 60) setSize(size - 20)
  }

  return (
    <>

      <div style={{ textAlign: "center", margin: "20px" }}>
        <button onClick={decreaseSize} style={{ fontSize: "20px", marginRight: "10px" }}>
          −
        </button>

        <span style={{ fontSize: "18px" }}>{size}px</span>

        <button onClick={increaseSize} style={{ fontSize: "20px", marginLeft: "10px" }}>
          +
        </button>
      </div>


      <div style={{ display: "flex", gap: "20px", margin: "50px" }}>
        <Card
          image="https://images.pexels.com/photos/236047/pexels-photo-236047.jpeg"
          name="Devansh"
          email="vashisthadevsnsh123@gmail.com"
          width={size}
          height={size}
        />

        <Card
          image="https://a-z-animals.com/media/2011/07/shutterstock_348950189.jpg"
          name="Piyush"
          email="vashisthadevsnsh123@gmail.com"
          width={size}
          height={size}
        />

        <Card
          image="https://images.unsplash.com/photo-1562080411-a1afc4016a64"
          name="Tanuj"
          email="vashisthadevsnsh123@gmail.com"
          width={size}
          height={size}
        />
      </div>
    </>
  )
}

export default App
