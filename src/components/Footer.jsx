import React from 'react';
import { Facebook, Instagram, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <div className='bg-[#0578FF] w-full py-6 md:py-6'>
      <div className="container mx-auto px-4 md:px-12">
        <div className='flex flex-col gap-6 md:gap-8'>

          {/* Logo dan Ikon Sosial Media */}
          <div className="flex flex-col md:flex-row justify-between items-center w-full gap-5">
            {/* Logo */}
            <h1 className='font-semibold text-2xl md:text-xl text-white'>
              Metro<span className='text-[#202020]'>Rail</span>
            </h1>

            {/* Grup Ikon Sosial Media */}
            <div className='flex gap-5'>
              <a href="https://instagram.com/rakha_wijaya1" target='_blank' rel="noopener noreferrer" aria-label='Instagram'>
                <Instagram size={24} className="text-white hover:text-gray-200 transition-colors" />
              </a>
              <a href="https://github.com/raka-wijaya" target='_blank' rel="noopener noreferrer" aria-label='GitHub'>
                <Github size={24} className="text-white hover:text-gray-200 transition-colors" />
              </a>
            </div>
          </div>


          {/* Bagian Bawah: Navigasi dan Hak Cipta */}
          <div className='flex flex-col md:flex-row justify-between items-center w-full gap-4 md:gap-6 text-white'>
            <div className='flex flex-col md:flex-row gap-4 md:gap-6 text-sm font-medium'>
              <Link to="/about" className='hover:underline font-Montserrat'>About Us</Link>
              <Link to="/terms-of-use" className='hover:underline font-Montserrat'>Terms of use</Link>
              <Link to="/CustomerService" className='hover:underline font-Montserrat'>Customer Service</Link>
            </div>

            {/* Hak Cipta */}
            <p className="text-sm text-center md:text-right font-Montserrat">
              &copy; {new Date().getFullYear()} MetroRail. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Footer;
