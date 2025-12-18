import { formatCurrency } from "../utils/currency";

export default function CarTable({ cars, handleSewa }) {
    return (
        <div className="table-wrapper">
            <table className="table">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama Mobil</th>
                        <th>Harga</th>
                        <th>Sewa</th>
                    </tr>
                </thead>
                <tbody>
                    {cars.map((car, i) => (
                            <tr key={car.id}>
                                <td>{i + 1}</td>
                                <td>{car.model} {car.CarBrands.brand}</td>
                                <td>{formatCurrency(car.pricePerDay)}/days</td>
                                <td>
                                <button className="btn-sewa" onClick={() => handleSewa(car)}>Sewa</button>
                                </td>
                            </tr>
                         ))}
                </tbody>
            </table>
        </div>
    );
}