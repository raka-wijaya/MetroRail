import React, { useState } from 'react';
import { ChevronDown, ArrowRightLeft } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';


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

// Data kereta api Indonesia
const allIndonesianTrains = [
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


function LoginPromptModal({ isOpen, onClose, onLoginRedirect }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-transparent flex items-center justify-center p-4 z-[9999]">
      <div className="bg-white rounded-xl shadow-2xl px-6 py-8 w-full max-w-sm text-center">
        <h3 className="text-xl font-bold mb-4 text-gray-900 font-Montserrat">Login Required</h3>
        <p className="mb-6 text-gray-700 font-Montserrat">You need to be logged in to book a ticket.</p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onLoginRedirect}
            className="w-full py-2 px-4 font-Montserrat bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors shadow-md"
          >
            Go to Login Page
          </button>
          <button
            onClick={onClose}
            className="w-full py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}


// Komponen untuk menampilkan kartu kereta individual
function TrainCard({ train, selectedDate, user, setShowLoginModal }) {
  const isNextDayArrival = train.arrivalTime < train.departureTime;
  const navigate = useNavigate();

  const formatDisplayDate = (date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  const handleClassCardClick = (classType, details) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    navigate('/book-ticket', {
      state: {
        selectedTrain: train,
        classType: classType,
        price: parseInt(details.price, 10),
        departureDate: selectedDate.toISOString(),
        user: user,
      }
    });
  };

  const departureStationCode = parseStationFullName(train.displayDepartureStation).code;
  const arrivalStationCode = parseStationFullName(train.displayArrivalStation).code;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-4 border border-gray-200">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{train.id} - {train.name}</h3>
        <button className="text-blue-600 text-sm hover:underline font-Montserrat">View train schedule</button>
      </div>
      <p className="text-sm text-gray-600 mb-3 font-Montserrat">Operating every <span className="font-medium font-Montserrat bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs">
          {train.runsOn}</span></p>

      <div className="flex justify-between items-center text-sm text-gray-700 mb-4">
        <div>
          <p className="font-semibold">{formatDisplayDate(selectedDate)}</p>
          <p>{train.departureTime} {train.departureTime.includes('AM') || train.departureTime.includes('PM') ? '' : 'AM'}</p>
          <p className="text-gray-500">{departureStationCode}</p>
        </div>
        <div className="text-center">
          <p className="text-gray-500 text-xs">{train.duration.replace('J', 'h')}</p>
          <div className="w-20 h-0.5 bg-gray-300 mx-auto my-1"></div>
        </div>
        <div className="text-right">
          <p className="font-semibold">
            {isNextDayArrival ? `${formatDisplayDate(new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000))}` : formatDisplayDate(selectedDate)}
          </p>
          <p>{train.arrivalTime} {train.arrivalTime.includes('AM') || train.arrivalTime.includes('PM') ? '' : 'AM'}</p>
          <p className="text-gray-500">{arrivalStationCode}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(train.availability).map(([classType, details]) => (
          <div
            key={classType}
            onClick={() => details.status.includes('Avl') && handleClassCardClick(classType, details)}
            className={`p-3 rounded-lg text-center font-Montserrat text-sm font-medium flex flex-col items-center space-y-1 cursor-pointer transition-all duration-200
              ${details.status.includes('Avl')
                ? 'bg-green-100 text-green-700 border border-green-200 hover:bg-green-200'
                : (details.status.includes('Wt')
                  ? 'bg-yellow-100 text-yellow-700 border border-yellow-200 opacity-70 cursor-not-allowed'
                  : 'bg-red-100 text-red-700 border border-red-200 opacity-70 cursor-not-allowed'
                )
              }
            `}
          >
            <p className="font-bold font-Montserrat">{classType}</p>
            <p className="text-xs font-Montserrat">{details.status}</p>
            {details.price && (
              <p className="font-semibold font-Montserrat">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(parseInt(details.price, 10))}</p>
            )}
            {!details.status.includes('Avl') && (
                <button
                  disabled
                  className="w-full bg-gray-300 text-gray-600 text-sm py-2 rounded-md font-Montserrat cursor-not-allowed mt-2"
                >
                  Not available
                </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Komponen untuk menampilkan hasil pencarian
function TrainSearchResults({ user }) {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = location.state || {};

  const [showLoginModal, setShowLoginModal] = useState(false);

  const {
    fromStation = '',
    toStation = '',
    departureDate: departureDateString,
    passengerCount = 1,
    isRoundTrip = false,
    returnDate: returnDateString,
    user: userFromForm,
  } = searchParams;

  const currentUser = user || userFromForm;


  const selectedDate = departureDateString ? new Date(departureDateString) : new Date();
  const returnDate = returnDateString ? new Date(returnDateString) : null;


  const getFullDayName = (date) => {
    return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
  };

  const selectedDayOfWeek = getFullDayName(selectedDate);


  const filteredTrains = allIndonesianTrains.filter(train => {
    const matchesStations =
      train.departureStation.toLowerCase() === fromStation.toLowerCase() &&
      train.arrivalStation.toLowerCase() === toStation.toLowerCase();

    if (!matchesStations) {
      return false;
    }

    if (train.runsOn === 'Everyday') {
      return true;
    } else if (train.runsOn.includes(',')) {
      const runsOnDays = train.runsOn.split(',').map(day => day.trim());
      return runsOnDays.includes(selectedDayOfWeek.substring(0, 3));
    } else {
      return train.runsOn === selectedDayOfWeek;
    }
  });


  const getDisplayStationName = (fullStationName) => {
    const parsed = parseStationFullName(fullStationName);
    return `${parsed.code}, ${parsed.name} Station`;
  };


  const getDayName = (date) => {
    return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
  };

  const getDayNumber = (date) => {
    return date.getDate();
  };

  const generateDateTiles = (baseDate) => {
    const tiles = [];
    baseDate.setHours(0, 0, 0, 0);

    for (let i = -2; i <= 3; i++) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() + i);
      const isSelected = baseDate.toDateString() === date.toDateString();
      tiles.push({
        dayName: getDayName(date),
        dayNumber: getDayNumber(date),
        dateValue: date,
        isSelected: isSelected
      });
    }
    return tiles;
  };

  const dateTiles = generateDateTiles(selectedDate);

  const handleBackToForm = () => {
    navigate('/');
  };

  const handleLoginRedirectFromModal = () => {
    setShowLoginModal(false);
    navigate('/login');
  };

  return (
    <div className="bg-gray-100 font-sans text-gray-800 container mx-auto w-full"> 
      <header className="bg-white shadow-sm py-4"> 
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-center"> {/* Menambahkan padding horizontal responsif di sini */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2 md:mb-0 font-Montserrat">Your Search Results</h1>
          <div className="text-gray-600 text-sm font-Montserrat">
            <p>{getDisplayStationName(fromStation)} ke {getDisplayStationName(toStation)}</p>
            <p>
              {new Intl.DateTimeFormat('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(selectedDate)}
              {isRoundTrip && returnDate ? ` - ${new Intl.DateTimeFormat('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(returnDate)}` : ''}
              {' | '}
              {passengerCount} Passenger{passengerCount > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </header>

      <main
        className="max-w-6xl mx-auto 
                   px-4 py-6 
                   flex flex-col lg:flex-row gap-8"
      >
        <aside className="w-full lg:w-1/3 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex flex-col gap-4">
              <div className="border-b-2 border-gray-200 pb-2">
                <span className="text-gray-700 font-semibold font-Montserrat">{getDisplayStationName(fromStation)}</span>
                <p className="text-sm text-gray-500 font-Montserrat">From the Station</p>
              </div>
              <div className="border-b-2 border-gray-200 pb-2">
                <span className="text-gray-700 font-semibold font-Montserrat">{getDisplayStationName(toStation)}</span>
                <p className="text-sm text-gray-500 font-Montserrat">To the Station</p>
              </div>
              <button
                onClick={handleBackToForm}
                className="w-full py-3 bg-blue-600 font-Montserrat text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Find another train
              </button>
            </div>
          </div>
        </aside>

        <section className="w-full lg:w-2/3">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4 font-Montserrat">Train Available <span className="text-gray-500 text-base font-normal font-Montserrat">({filteredTrains.length} Train Available)</span></h2>

            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2 mb-6 shadow-sm">
              <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600">
                <ChevronDown size={20} className="rotate-90" />
              </button>
              <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
                {dateTiles.map((tile, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center p-2 rounded-lg cursor-pointer transition-colors ${
                      tile.isSelected ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-xs font-medium font-Montserrat">{tile.dayName}</span>
                    <span className="text-lg font-bold font-Montserrat">{tile.dayNumber}</span>
                  </div>
                ))}
              </div>
              <button className="p-2 rounded-full hover:bg-gray-200 text-gray-600">
                <ChevronDown size={20} className="-rotate-90" />
              </button>
            </div>

            <div className="space-y-6">
              {filteredTrains.length > 0 ? (
                filteredTrains.map((train) => (
                  <TrainCard
                    key={train.id}
                    train={train}
                    selectedDate={selectedDate}
                    user={currentUser}
                    setShowLoginModal={setShowLoginModal}
                  />
                ))
              ) : (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative" role="alert">
                  <span className="block sm:inline ml-2 font-Montserrat">There are no trains available for this route on the selected date.</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <LoginPromptModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginRedirect={handleLoginRedirectFromModal}
      />
    </div>
  );
}

export default TrainSearchResults;
