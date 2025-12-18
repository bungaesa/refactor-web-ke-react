import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/currency";

export default function CarCard({ car }) {
    const slug = `${car.CarBrands.brand}-${car.model}`
                .toLowerCase()
                .replace(/\s+/g, "-");
    return (
        <div className="car-card">
            <h3 className="card-title">{car.model}</h3>
            <p className="card-content">{car.CarBrands.brand}</p>
            <img src={`https://image.rentalmobilosborn.com/${car.image}`} />
            <p>{formatCurrency(car.pricePerDay)}/days</p>
            <Link to={`/detail/${slug}`}>
            <button className="btn-card">Detail</button></Link>
        </div> 
    );
}