export default function CarCard({ car }) {
    return (
        <div className="car-card">
            <h3 className="card-title">{car.model}</h3>
            <p className="card-content">{car.CarBrands.brand}</p>
            <img src={`https://image.rentalmobilosborn.com/${car.image}`} />
            <p>{car.pricePerDay.toLocaleString()}/days</p>
            <a href={`/detail/${car.CarBrands.brand.toLowerCase()}-${car.model.toLowerCase().replace(/\s+/g, '-')}`}>
            <button className="btn-card">Detail</button></a>
        </div> 
    );
}