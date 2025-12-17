import { useEffect } from "react";
import { getCarModels } from "../services/carService";
import { useState } from "react";
import CarTable from "../components/Table/CarTable";
import CarCard from "../components/card/CarCard";
import '../styles/home.css'

export default function Home() {
    const [allCars, setAllCars] = useState ([]);

    useEffect(() => {
    getCarModels().then((data) => {
        const cars = data.flatMap(item => item.cars);
        setAllCars(cars);
     });
    }, []); 
    
    const handleSewa = (car) => {
        const yakin = window.confirm(
            `Apakah Anda yakin ingin menyewa ${car.model} dengan harga Rp ${car.pricePerDay.toLocaleString()} ?`);
        alert(yakin ? "Pemesanan Berhasil!" : "Dibatalkan");
    };

    

return (
    <>
        <div id="main-header">
            <h1 className="judul-header">Rental Mobil di Indonesia</h1>
        
            <div className="form-card">
                <label>Lokasi Pengambilan:</label>
                <input type="text" placeholder="Lokasi Pengambilan"/>

                <label>Tanggal Pengambilan:</label>
                <input type="datetime-local" />

                <label>Tanggal Pengembalian:</label>
                <input type="datetime-local" />

                <button className="submit-btn">Cari Mobil</button>
            </div>
        </div>

        <div className="highlight">
            <h2>Sewa Mobil Jakarta, Lepas Kunci & Rental Terdekat di Osborn</h2>
            <p>Osborn hadir sebagai solusi sewa mobil Jakarta yang fleksibel dan terpercaya. Kami menyediakan layanan rental mobil harian, mingguan, atau bulanan.</p>
        </div>

        <div>
            <h2>Mengapa Pilih Osborn?</h2>
            <ul className="custom-list">
                <li>Pembayaran AMAN</li>
                <li>Layanan Antar-Jemput Mobil</li>
                <li>Mobil Terawat & Nyaman</li>
                <li>Pelayanan Terbaik</li>
                <li>Beragam pilihan Mobil</li>
            </ul>
        </div>

        
        <h2>Mobil Terlaris</h2>
        <CarTable cars={allCars} handleSewa={handleSewa} />

        <h2>Mobil Terlaris</h2>
        <div className="card-container">
            {allCars.map((car) =>  (
                    <CarCard key={car.id} car={car}/>  
                ))}
        </div>
    </>
); 
} 