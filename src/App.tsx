// src/App.tsx
import { useState, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CarList } from './components/CarList';
import { WhyUs } from './components/WhyUs';
import { HowToOrder } from './components/HowToOrder';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Faq } from './components/Faq';
import { Pricing } from './components/Pricing';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';

// Definisikan tipe untuk data mobil
export interface Car {
  name: string;
  price: string;
  type: string;
  seats: number;
  description: string;
  tag: { text: string; type: 'gold' | 'green' };
  image: string;
}

export default function App() {
  // State untuk menyimpan mobil yang dipilih dari CarList
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  
  // Ref untuk scroll ke form booking
  const formRef = useRef<HTMLElement>(null);

  const handleCarSelection = (car: Car) => {
    setSelectedCar(car);
    // Scroll ke form booking saat mobil dipilih
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-5">
        <Hero />
        <CarList onCarSelect={handleCarSelection} />
        <WhyUs />
        <HowToOrder />
        <Testimonials />
        <Gallery />
        <Faq />
        <Pricing />
        {/* Menggunakan 'ref' untuk dituju oleh handleCarSelection */}
        <BookingForm selectedCar={selectedCar} ref={formRef} />
      </main>
      <Footer />
    </>
  );
}