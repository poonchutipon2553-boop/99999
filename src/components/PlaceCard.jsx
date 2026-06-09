function PlaceCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />

      <div className="card-detail">
        {props.bestseller && (
          <p className="bestseller">🔥 สินค้าขายดี</p>
        )}

        <h2>{props.name}</h2>
        <p>ประเภท: {props.type}</p>
        <p>{props.description}</p>
        <p>จำนวนสินค้า: {props.stock} ชิ้น</p>
        <p className="ready">✅ พร้อมขาย</p>
      </div>
    </div>
  )
}

export default PlaceCard