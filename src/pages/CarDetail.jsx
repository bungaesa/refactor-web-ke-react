import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCarDetail } from "../Services/CarService";
import { formatCurrency } from "../components/utils/currency";

export default function CarDetail() {
    const { slug } = useParams();
    const [car, setCar] = useState(null);

    useEffect(() => {
        getCarDetail(slug).then((data) => {
        setCar(data);
      });
  }, [slug]);


  if (!car) return <p>Loading...</p>;

  return (
    <div className="card-detail">
      <h1>{car.model}</h1>
      <p>{car.description}</p>
      <p>Kapasitas : {car.seats} Orang</p>
      <p>Baris : {car.rows}</p>
      <p>transmisi : {car.transmission}</p>
      <img src={`https://image.rentalmobilosborn.com/${car.image}`} />
      <p>{formatCurrency(car.pricePerDay)}/days</p>
      <button className="btn-card">Pesan Sekarang</button>
    </div>
  );
}