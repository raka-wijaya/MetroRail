import React from 'react';
import { Link } from 'react-router-dom'; 

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center mt-20 bg-gray-100 text-gray-800 font-Montserrat p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-lg w-full">
        <h1 className="text-9xl font-extrabold text-red-600 mb-4 font-Montserrat">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-Montserrat">Page Not Found</h2>
        <p className="text-lg text-gray-700 mb-6 font-Montserrat">
          Oops! This page is not available. Please contact customer service.
        </p>
        <Link
          to="/" 
          className="inline-flex font-Montserrat items-center px-6 py-3 font-Poppins border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
