function PlaceCard(props) {
  return (
    <div className="place-card">
      <div className="image-container">
        <img src={props.image} alt={props.name} />
        {/* เพิ่มป้ายแท็กประเภทที่มีสีสันสดใส */}
        <span className="badge">{props.type}</span>
      </div>

      <div className="place-content">
        <h2>{props.name}</h2>
        <p className="province-text">📍 จังหวัด{props.province}</p>
        <p className="description-text">{props.description}</p>
      </div>
    </div>
  );
}

export default PlaceCard;