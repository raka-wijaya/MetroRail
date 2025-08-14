import React from 'react';
import '../App.css'; // Tetap pertahankan jika ada CSS dasar lainnya
import TrainImage from '../assets/image/ChatGPT Image Aug 7, 2025, 02_51_29 PM.png'; // Sesuaikan path ke gambar Anda
import TrainBookingForm from '../components/TrainBookingFrom';

function Home() {
  return (
    <div className='mt-20'>
      <div className='py-6 px-4 md:py-6 md:px-12 container mx-auto'>
        <div className='flex flex-col-reverse md:flex-row justify-between items-center gap-8 md:gap-12'>
          {/* Konten teks dan form */}
          <div className='flex flex-col gap-4 text-center md:text-left'>
            <h1 className='bg-[#0578FF] py-2.5 px-5 text-white w-fit text-center font-medium text-sm font-Montserrat rounded-full mx-auto md:mx-0'>Hello Travellers</h1>
            <h2 className='font-Montserrat text-[#202020] text-3xl md:text-5xl font-medium'>
              made your booking <br className='hidden md:block'/> experience easy!
            </h2>
            <p className='font-Montserrat text-[#606060] text-sm md:text-base'>
              Train booking is a process of choosing and purchasing train seats online. <br /> It is an easy  process but we are here to make it much better & simple.
            </p>
            
            {/* Mengatur form agar bisa menyesuaikan lebar */}
            <div className='w-full md:w-auto'>
              <TrainBookingForm />
            </div>
          </div>
          
          {/* Gambar kereta */}
          <div className='w-full md:w-1/2 hidden md:block sm:block'>
            <img 
              src={TrainImage} 
              alt="Train on a railway track" 
              className='w-full h-auto max-w-full'
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;