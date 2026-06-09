import './App.css'
import places from './data/places'
import PlaceCard from './components/PlaceCard'

function App() {
  return (
    <div className="container">
      <h1>ร้านไอทีสยาม</h1>
      <p className="sub">สินค้าไอทีครบครัน ราคาถูก ของแท้ 100%</p>

      <div className="card-list">
        {places.map((place) => (
          <PlaceCard
            key={place.id}
            name={place.name}
            type={place.type}
            description={place.description}
            image={place.image}
            stock={place.stock}
            bestseller={place.bestseller}
          />
        ))}
      </div>
    </div>
  )
}

export default App
