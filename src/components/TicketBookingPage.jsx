import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Fungsi helper yang SAMA dengan di SearchResultsPage untuk mengekstrak nama stasiun dan kodenya
const parseStationFullName = (fullStationName) => {
  const match = fullStationName.match(/(.*)\s\((\w+)\)/);
  if (match) {
    return {
      name: match[1].trim(), 
      code: match[2],        
      fullName: fullStationName
    };
  }
  return { name: fullStationName, code: fullStationName, fullName: fullStationName }; 
};


// Data kereta api Indonesia (disalin dari SearchResultsPage.jsx untuk konsistensi)
const AllIndonesianTrains = [
  {
    id: '76',
    name: 'MATARAM',
    runsOn: 'Friday',
    departureTime: '21:40',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '21:49',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 09 minutes',
    availability: { 'Executive': { status: 'Avl - 20', price: '450000' }, 'Economy': { status: 'Avl', price: '340000' } }
  },
  {
    id: '92',
    name: 'JAYABAYA',
    runsOn: 'Friday',
    departureTime: '22:15',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '22:25',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 10 minutes',
    availability: { 'Executive': { status: 'Avl', price: '420000' }, 'Economy': { status: 'Avl', price: '300000' } }
  },
  {
    id: '258',
    name: 'Progo',
    runsOn: 'Friday',
    departureTime: '23:20',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '23:30',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 10 minutes',
    availability: { 'Economy': { status: 'Avl', price: '265000' } }
  },
  {
    id: '74',
    name: 'Fajar Utama Solo',
    runsOn: 'Saturday',
    departureTime: '05:40',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '05:50',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 10 minutes',
    availability: { 'Executive': { status: 'Avl - 49', price: '435000' }, 'Economy': { status: 'Avl', price: '300000' } }
  },
  {
    id: '114',
    name: 'Sawunggalih',
    runsOn: 'Saturday',
    departureTime: '06:30',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '06:40',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 10 minutes',
    availability: { 'Executive': { status: 'Avl - 45', price: '230000' }, 'Economy': { status: 'Avl', price: '150000' } }
  },
  {
    id: '178',
    name: 'Tawang Jaya Premium',
    runsOn: 'Saturday',
    departureTime: '06:45',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '06:56',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 11 minutes',
    availability: { 'Executive': { status: 'Avl', price: '310000' }, 'Economy': { status: 'Avl', price: '210000' } }
  },
  {
    id: '106',
    name: 'GajahWong',
    runsOn: 'Saturday',
    departureTime: '07:55',
    departureStation: 'Pasar Senen (PSE)',
    displayDepartureStation: 'Pasar Senen (PSE)',
    arrivalTime: '08:05',
    arrivalStation: 'Jatinegara (JNG)',
    displayArrivalStation: 'Jatinegara (JNG)',
    duration: '00h 10 minutes',
    availability: { 'Executive': { status: 'Avl', price: '375000' }, 'Economy': { status: 'Avl', price: '265000' } }
  },
  {
    id: 'JNG-PSE-R', name: 'KA Lokal Jatinegara', runsOn: 'Everyday',
    departureTime: '09:00', departureStation: 'Jatinegara (JNG)', displayDepartureStation: 'Jatinegara (JNG)',
    arrivalTime: '09:15', arrivalStation: 'Pasar Senen (PSE)', displayArrivalStation: 'Pasar Senen (PSE)',
    duration: '00h 15 minutes',
    availability: { 'Economy': { status: 'Avl - 100', price: '15000' } }
  },
  {
    id: '130',
    name: 'Papandayan',
    runsOn: 'Everyday',
    departureTime: '06:52',
    departureStation: 'Jatinegara (JNG)',
    displayDepartureStation: 'Jatinegara (JNG)',
    arrivalTime: '09:59',
    arrivalStation: 'Kiaracondong (KAC)',
    displayArrivalStation: 'Kiaracondong (KAC)',
    duration: '03h 07 minutes',
    availability: { 'Executive': { status: 'Avl', price: '175000' }, 'Economy': { status: 'Avl', price: '125000' } }
  },
  {
    id: '130P',
    name: 'Papandayan Priority',
    runsOn: 'Everyday',
    departureTime: '06:52',
    departureStation: 'Jatinegara (JNG)',
    displayDepartureStation: 'Jatinegara (JNG)',
    arrivalTime: '09:59',
    arrivalStation: 'Kiaracondong (KAC)',
    displayArrivalStation: 'Kiaracondong (KAC)',
    duration: '03h 07 minutes',
    availability: { 'Executive': { status: 'Avl - 20', price: '300000' } }
  },
  {
    id: 'KAC-JNG-R', name: 'KA Lokal Kiaracondong', runsOn: 'Everyday',
    departureTime: '10:00', departureStation: 'Kiaracondong (KAC)', displayDepartureStation: 'Kiaracondong (KAC)',
    arrivalTime: '13:00', arrivalStation: 'Jatinegara (JNG)', displayArrivalStation: 'Jatinegara (JNG)',
    duration: '03h 00 minutes',
    availability: { 'Economy': { status: 'Avl - 80', price: '120000' } }
  },
  {
    id: '69',
    name: 'Malabar',
    runsOn: 'Saturday',
    departureTime: '17:55',
    departureStation: 'Bandung (BD)',
    displayDepartureStation: 'Bandung (BD)',
    arrivalTime: '18:05',
    arrivalStation: 'Kiaracondong (KAC)',
    displayArrivalStation: 'Kiaracondong (KAC)',
    duration: '00h 10 minutes',
    availability: { 'Executive': { status: 'Avl', price: '550000' }, 'Economy': { status: 'Avl', price: '345000' } }
  },
  {
    id: '127',
    name: 'Pangandaran',
    runsOn: 'Saturday',
    departureTime: '21:29',
    departureStation: 'Bandung (BD)',
    displayDepartureStation: 'Bandung (BD)',
    arrivalTime: '21:39',
    arrivalStation: 'Kiaracondong (KAC)',
    displayArrivalStation: 'Kiaracondong (KAC)',
    duration: '00h 10 minutes',
    availability: { 'Executive': { status: 'Avl', price: '60000' }, 'Economy': { status: 'Avl', price: '40000' } }
  },
  {
    id: 'BD-KAC-R', name: 'KA Lokal Bandung', runsOn: 'Everyday',
    departureTime: '07:30', departureStation: 'Kiaracondong (KAC)', displayDepartureStation: 'Kiaracondong (KAC)',
    arrivalTime: '07:45', arrivalStation: 'Bandung (BD)', displayArrivalStation: 'Bandung (BD)',
    duration: '00h 15 minutes',
    availability: { 'Economy': { status: 'Avl - 120', price: '10000' } }
  },
  {
    id: '100',
    name: 'Harina',
    runsOn: 'Sunday',
    departureTime: '09:35',
    departureStation: 'Bandung (BD)',
    displayDepartureStation: 'Bandung (BD)',
    arrivalTime: '13:38',
    arrivalStation: 'Cirebon (CN)',
    displayArrivalStation: 'Cirebon (CN)',
    duration: '04h 03 minutes',
    availability: { 'Executive': { status: 'Avl', price: '390000' }, 'Economy': { status: 'Avl', price: '225000' } }
  },
  {
    id: '172',
    name: 'Ciremai',
    runsOn: 'Sunday',
    departureTime: '16:55',
    departureStation: 'Bandung (BD)',
    displayDepartureStation: 'Bandung (BD)',
    arrivalTime: '20:47',
    arrivalStation: 'Cirebon (CN)',
    displayArrivalStation: 'Cirebon (CN)',
    duration: '03h 52 minutes',
    availability: { 'Executive': { status: 'Avl', price: '390000' }, 'Economy': { status: 'Avl', price: '225000' } }
  },
  {
    id: 'CN-BD-R', name: 'Ciremai Balik', runsOn: 'Everyday',
    departureTime: '11:00', departureStation: 'Cirebon (CN)', displayDepartureStation: 'Cirebon (CN)',
    arrivalTime: '14:50', arrivalStation: 'Bandung (BD)', displayArrivalStation: 'Bandung (BD)',
    duration: '03h 50 minutes',
    availability: { 'Executive': { status: 'Avl - 40', price: '380000' }, 'Economy': { status: 'Avl - 70', price: '230000' } }
  },
  {
    id: '32',
    name: 'Pandalungan',
    runsOn: 'Monday',
    departureTime: '19:55',
    departureStation: 'Gambir (GMR)',
    displayDepartureStation: 'Gambir (GMR)',
    arrivalTime: '06:03',
    arrivalStation: 'Sidoarjo (SDA)',
    displayArrivalStation: 'Sidoarjo (SDA)',
    duration: '10h 08 minutes',
    availability: { 'Executive': { status: 'Avl', price: '600000' } }
  },
  {
    id: '32P',
    name: 'Pandalungan Priority',
    runsOn: 'Monday',
    departureTime: '19:55',
    departureStation: 'Gambir (GMR)',
    displayDepartureStation: 'Gambir (GMR)',
    arrivalTime: '06:03',
    arrivalStation: 'Sidoarjo (SDA)',
    displayArrivalStation: 'Sidoarjo (SDA)',
    duration: '10h 08 minutes',
    availability: { 'Executive': { status: 'Avl - 13', price: '795000' } }
  },
  {
    id: 'SDA-GMR-R', name: 'Pandalungan Balik', runsOn: 'Tuesday',
    departureTime: '07:00', departureStation: 'Sidoarjo (SDA)', displayDepartureStation: 'Sidoarjo (SDA)',
    arrivalTime: '17:00', arrivalStation: 'Gambir (GMR)', displayArrivalStation: 'Gambir (GMR)',
    duration: '10h 00 minutes',
    availability: { 'Executive': { status: 'Avl - 50', price: '650000' } }
  },
];


function TicketBookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;

  // State untuk detail penumpang, sekarang termasuk email
  const [passengerEmail, setPassengerEmail] = useState('');
  const [passengerName, setPassengerName] = useState('');
  const [passengerId, setPassengerId] = useState('');
  const [ticketQuantity, setTicketQuantity] = useState(1);
  const [bookingMessage, setBookingMessage] = useState('');
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);


  useEffect(() => {
    // Arahkan kembali jika tidak ada data kereta atau user
    if (!state || !state.selectedTrain || !state.user) {
      setTimeout(() => navigate('/'), 0);
    } else {

      setPassengerEmail(state.user.email || '');

      setPassengerName(state.user.name || '');
    }
  }, [state, navigate]);

  if (!state || !state.selectedTrain || !state.user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-700 font-Montserrat">Loading train details, please wait...</p>
      </div>
    );
  }

  const {
    selectedTrain,
    classType,
    price,
    departureDate,
  } = state;

  // Mengurai detail stasiun dari objek selectedTrain yang dikirim
  const departureStationInfo = parseStationFullName(selectedTrain.departureStation);
  const arrivalStationInfo = parseStationFullName(selectedTrain.arrivalStation);

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);

  const totalPayment = price * ticketQuantity;

  // Handler untuk submit form pemesanan
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!passengerEmail.trim() || !passengerName.trim() || !passengerId.trim() || ticketQuantity <= 0) {
      setBookingMessage('Mohon lengkapi semua detail penumpang (Email, Nama, No. Identitas) dan pastikan jumlah tiket minimal 1.');
      return;
    }
    setShowConfirmationModal(true);
  };

  // Handler untuk mengkonfirmasi pemesanan dari modal
  const confirmBooking = () => {
    // logika bila ada api dari backend
    setBookingMessage(
      `Pemesanan berhasil untuk ${passengerName} (${passengerEmail})!
       Kereta: ${selectedTrain.name} (${selectedTrain.id}), Kelas: ${classType},
       Rute: ${departureStationInfo.fullName} ke ${arrivalStationInfo.fullName},
       Keberangkatan: ${new Date(departureDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} pukul ${selectedTrain.departureTime},
       Jumlah: ${ticketQuantity}, Total: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalPayment)}.
       Tiket Anda akan dikirim ke ${passengerEmail}. Terima kasih!`
    );
    setShowConfirmationModal(false);

  };

  return (
    <div className="container mx-auto bg-gray-100 mt-16 text-gray-800 py-6 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg px-4 py-6 md:px-12 md:py-6">
        <h1 className="text-3xl font-bold text-[#0578FF] mb-6 text-center font-Montserrat">Ticket Reservation</h1>

        {/* Ringkasan Detail Kereta */}
        <div className="mb-8 px-4 py-6 bg-blue-50 rounded-lg border border-blue-200">
          <h2 className="text-xl font-semibold text-blue-800 mb-3 font-Montserrat">Your Preferred Train</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 font-Montserrat">
            <div>
              <p><strong>Train:</strong> {selectedTrain.name} ({selectedTrain.id})</p>
              <p><strong>Route:</strong> {departureStationInfo.fullName} ke {arrivalStationInfo.fullName}</p>
              <p>
                <strong>Departure:</strong>{' '}
                {new Date(departureDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} o'clock {selectedTrain.departureTime}
              </p>
              <p>
                <strong>Arrival:</strong>{' '}
                {
                  new Date(departureDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                } o'clock {selectedTrain.arrivalTime} {selectedTrain.arrivalTime < selectedTrain.departureTime && <span className="text-xs italic">(the next day)</span>}
              </p>
            </div>
            <div>
              <p><strong>Duration:</strong> {selectedTrain.duration.replace('j', 'h')}</p>
              <p><strong>Class:</strong> <span className="font-bold text-blue-700">{classType}</span></p>
              <p><strong>Price per ticket:</strong> <span className="font-bold text-green-700">{formattedPrice}</span></p>
            </div>
          </div>
        </div>

        {/* Formulir Detail Penumpang */}
        <form onSubmit={handleBookingSubmit} className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 font-Montserrat">Passenger Details</h2>

          {/* Email from Login */}
          <div>
            <label htmlFor="passengerEmail" className="block text-sm font-medium text-gray-700 mb-1 font-Montserrat">Email</label>
            <input
              type="email"
              id="passengerEmail"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-gray-50 cursor-not-allowed"
              value={passengerEmail}
              readOnly 
              required
            />
          </div>

          {/* Nama Lengkap */}
          <div>
            <label htmlFor="passengerName" className="block text-sm font-medium text-gray-700 mb-1 font-Poppins">Full Name</label>
            <input
              type="text"
              id="passengerName"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-gray-50 cursor-not-allowed"
              value={passengerName}
              readOnly 
              required
            />
          </div>
          {/* Nomor Identitas (KTP/Paspor) */}
          <div>
            <label htmlFor="passengerId" className="block text-sm font-medium text-gray-700 mb-1 font-Montserrat">Identity Number (KTP/Passport)</label>
            <input
              type="text"
              id="passengerId"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              value={passengerId}
              onChange={(e) => setPassengerId(e.target.value)}
              required
            />
          </div>
          {/* Jumlah Tiket */}
          <div>
            <label htmlFor="ticketQuantity" className="block text-sm font-medium text-gray-700 mb-1 font-Montserrat">Number of Tickets</label>
            <input
              type="number"
              id="ticketQuantity"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              value={ticketQuantity}
              onChange={(e) => setTicketQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))} // Minimal 1 tiket
              min="1"
              required
            />
          </div>

          {/* Total Pembayaran */}
          <div className="text-right text-xl font-bold text-gray-900 mt-6 pt-4 border-t border-gray-200 font-Montserrat">
            Total payment: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalPayment)}
          </div>

          {/* Tombol Konfirmasi Pemesanan */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md font-Montserrat"
          >
            Order Confirmation
          </button>
        </form>

        {/* Pesan Konfirmasi Pemesanan (setelah berhasil) */}
        {bookingMessage && (
          <div className="mt-6 p-4 bg-green-100 font-Montserrat text-green-800 rounded-lg text-sm text-center border border-green-300 whitespace-pre-wrap">
            {bookingMessage}
          </div>
        )}

        {/* Tombol Kembali */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate(-1)} // Kembali ke halaman sebelumnya (hasil pencarian)
            className="text-blue-600 hover:underline font-medium text-sm font-Montserrat"
          >
            &larr; Back to Search Results
          </button>
        </div>
      </div>

      {/* Modal Konfirmasi */}
      {showConfirmationModal && (
        <div className="fixed inset-0  flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl px-4 py-6 w-full max-w-sm text-center">
            <h3 className="text-lg font-bold mb-4 font-Montserrat">Order Confirmation</h3>
            <p className="mb-6 font-Montserrat">You will order {ticketQuantity} train tickets {selectedTrain.name} ({selectedTrain.id}) class {classType} with a total {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalPayment)}. Continue?</p>
            <div className="flex justify-around gap-4">
              <button
                onClick={() => setShowConfirmationModal(false)}
                className="flex-1 py-2 px-4 font-Montserrat border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                className="flex-1 py-2 px-4 bg-blue-600 font-Montserrat text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
              >
                Yes, Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TicketBookingPage;
