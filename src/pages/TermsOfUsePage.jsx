import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function TermsOfUsePage() {
  const navigate = useNavigate();

  return (
    <div className="mt-20 bg-gray-100 font-Montserrat text-gray-800">
      <div className="container mx-auto px-4 py-6 md:px-8 md:py-8 lg:px-12 lg:py-10">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate(-1)} // Kembali ke halaman sebelumnya
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium font-Poppins"
            >
              <ArrowLeft size={20} className="mr-2 font-Montserrat" /> Return
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center flex-grow font-Montserrat">
              Terms of Use
            </h1>
            {/* Spacer untuk menyeimbangkan tombol kembali jika tidak ada tombol di kanan */}
            <div className="w-20"></div> 
          </div>

          {/* Konten Syarat Penggunaan */}
          <div className="space-y-6 text-base md:text-lg leading-relaxed font-Montserrat">
            <p>
              By using the train ticket booking service through the MetroRail platform, you are deemed to have read, understood and agreed to the following terms and conditions:
            </p>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3 font-Montserrat">
              1. Use of Services
            </h2>
              <ul className="list-disc list-inside space-y-2 ml-4 font-Montserrat">
                <li>MetroRail services are only used to book official train tickets.</li>
                <li>Users are required to provide true, accurate, and up-to-date information when making a reservation.</li>
                <li>Any misuse of the service, such as fake bookings or the use of false data, will be blocked and may be reported to the authorities.</li>
              </ul>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3 font-Montserrat">
              2. Payment and Confirmation
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4 font-Montserrat">
              <li>Ticket reservations are only considered valid after successful payment.</li>
              <li>Ticket confirmation will be sent via email or registered mobile number.</li>
              <li>Ticket prices are subject to change at any time according to train operator policy and seat availability.</li>
            </ul>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3 font-Montserrat">
              3. Changes and Cancellations
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4 font-Montserrat">
              <li>Schedule changes or ticket cancellations are subject to the applicable train operator's provisions.</li>
              <li>An administration fee may be charged for any cancellation or change.</li>
            </ul>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3 font-Montserrat">
              4. User Rights & Obligations
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4 font-Montserrat">
              <li>Users are responsible for the confidentiality of their accounts and personal data.</li>
              <li>Users are required to comply with applicable safety regulations and rules at the station and during the journey.</li>
            </ul>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3 font-Montserrat">
              5. Limitation of Liability
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4 font-Montserrat">
              <li>MetroRail is not responsible for any losses arising from user negligence in checking booking details.</li>
              <li>MetroRail acts as a booking platform provider and is not responsible for delays, cancellations, or schedule changes made by train operators.</li>
            </ul>

            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3 font-Montserrat">
              6. Changes to Terms & Conditions
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4 font-Montserrat">
              <li>MetroRail reserves the right to change or update these terms and conditions at any time without prior notice.</li>
              <li>Users are advised to check this page periodically for updates.</li>
            </ul>

          </div>
        </div>
      </div>
    </div>
  );
}

export default TermsOfUsePage;
