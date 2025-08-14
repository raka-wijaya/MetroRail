import { useState, useRef, useEffect } from 'react';
import { ArrowRightLeft, CalendarDays } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useNavigate } from 'react-router-dom';

const datePickerCustomStyle = `
  .react-datepicker__input-container input {
    width: 100%;
    border: none;
    padding: 1.5rem 1rem 0.5rem 1rem;
    border-bottom: 2px solid #e5e7eb;
    background-color: transparent;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    color: #374151;
    border-radius: 0.5rem 0.5rem 0 0;
  }
  .react-datepicker__input-container input:focus {
    outline: none;
    border-color: #3b82f6;
  }
  .react-datepicker__input-container .react-datepicker__calendar-icon {
    display: none;
  }
  .react-datepicker__calendar-icon {
    display: none;
  }
  .react-datepicker__header {
    background-color: #eff6ff;
    border-bottom: 1px solid #bfdbfe;
  }
  .react-datepicker__current-month,
  .react-datepicker__day-name {
    color: #1f2937;
  }
  .react-datepicker__day--selected,
  .react-datepicker__day--keyboard-selected,
  .react-datepicker__day--in-selecting-range,
  .react-datepicker__day--in-range {
    background-color: #3b82f6;
    color: white;
    border-radius: 9999px;
  }
  .react-datepicker__day:hover {
    background-color: #e0f2fe;
    border-radius: 9999px;
  }
  .react-datepicker-popper {
    z-index: 9999 !important;
  }
`;

function TrainBookingForm({ user }) {
  const navigate = useNavigate();

  const allStations = [
    'Gambir (GMR)', 'Pasar Senen (PSE)', 'Jatinegara (JNG)', 'Manggarai (MRI)',
    'Bandung (BD)', 'Kiaracondong (KAC)', 'Cirebon (CN)', 'Sidoarjo (SDA)',
    'Purwakarta (PWK)', 'Yogyakarta (YK)', 'Lempuyangan (LPN)', 'Solo Balapan (SLO)',
    'Semarang Tawang Bank Jateng (SMT)', 'Semarang Poncol (SMC)', 'Purwokerto (PWT)', 'Kutoarjo (KTA)',
    'Surabaya Gubeng (SGU)', 'Surabaya Pasar Turi (SBI)', 'Malang (ML)', 'Malang Kota Lama (MLK)', 'Jember (JR)',
    'Kediri (KD)', 'Madiun (MN)', 'Ketapang (KTG)',
  ];

  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [departureDate, setDepartureDate] = useState(null);
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [returnDate, setReturnDate] = useState(null);
  const [passengerCount, setPassengerCount] = useState(1);

  const [filteredFromStations, setFilteredFromStations] = useState([]);
  const [filteredToStations, setFilteredToStations] = useState([]);
  const [activeInput, setActiveInput] = useState(null);

  const [errorMessage, setErrorMessage] = useState('');
  const [showError, setShowError] = useState(false);

  const fromInputRef = useRef(null);
  const toInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (fromInputRef.current && toInputRef.current &&
          !fromInputRef.current.contains(event.target) &&
          !toInputRef.current.contains(event.target)) {
        setActiveInput(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filterStations = (inputValue, setFilteredState) => {
    if (inputValue.length > 0) {
      const filtered = allStations.filter(station =>
        station.toLowerCase().includes(inputValue.toLowerCase())
      );
      setFilteredState(filtered);
    } else {
      setFilteredState([]);
    }
  };

  const handleFromFocus = () => {
    setActiveInput('from');
    filterStations(fromStation, setFilteredFromStations);
  };

  const handleToFocus = () => {
    setActiveInput('to');
    filterStations(toStation, setFilteredToStations);
  };

  const handleFromInputChange = (e) => {
    const value = e.target.value;
    setFromStation(value);
    filterStations(value, setFilteredFromStations);
    setActiveInput('from');
  };

  const handleToInputChange = (e) => {
    const value = e.target.value;
    setToStation(value);
    filterStations(value, setFilteredToStations);
    setActiveInput('to');
  };

  const handleSwapStations = () => {
    const tempFrom = fromStation;
    setFromStation(toStation);
    setToStation(tempFrom);
    filterStations(toStation, setFilteredFromStations);
    filterStations(fromStation, setFilteredToStations);
    setActiveInput(null);
  };

  const handleSelectStation = (type, station) => {
    if (type === 'from') {
      setFromStation(station);
    } else {
      setToStation(station);
    }
    setActiveInput(null);
  };

  const handlePassengerChange = (e) => {
    const value = e.target.value;
    if (value === '') {
      setPassengerCount('');
    } else {
      const numValue = parseInt(value, 10);
      if (!isNaN(numValue) && numValue >= 1 && numValue <= 10) {
        setPassengerCount(numValue);
      } else if (numValue < 1) {
        setPassengerCount(1);
      } else if (numValue > 10) {
        setPassengerCount(10);
      }
    }
  };

  const handleSearchTrains = () => {
    setErrorMessage('');
    setShowError(false);
    if (!fromStation || !allStations.includes(fromStation)) {
      setErrorMessage('Please select a valid departure station from the list.');
      setShowError(true);
      return;
    }
    if (!toStation || !allStations.includes(toStation)) {
      setErrorMessage('Please select a valid arrival station from the list.');
      setShowError(true);
      return;
    }
    if (fromStation === toStation) {
      setErrorMessage('Departure and arrival stations cannot be the same.');
      setShowError(true);
      return;
    }
    if (!departureDate) {
      setErrorMessage('Please select a departure date.');
      setShowError(true);
      return;
    }
    if (isRoundTrip && !returnDate) {
      setErrorMessage('Please select a return date for your round-trip.');
      setShowError(true);
      return;
    }
    if (isRoundTrip && returnDate && departureDate && returnDate < departureDate) {
      setErrorMessage('Return date cannot be before departure date.');
      setShowError(true);
      return;
    }
    if (passengerCount === '' || passengerCount < 1 || passengerCount > 10) {
      setErrorMessage('Passenger count must be between 1 and 10.');
      setShowError(true);
      return;
    }
    const searchParams = {
      fromStation,
      toStation,
      departureDate: departureDate ? departureDate.toISOString() : null,
      isRoundTrip,
      returnDate: isRoundTrip && returnDate ? returnDate.toISOString() : null,
      passengerCount,
      user: user,
    };
    navigate('/results', { state: searchParams });
  };

  return (
    <div className="container flex flex-col items-center justify-center font-Poppins">
      <style>{datePickerCustomStyle}</style>
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl w-full mb-8">
        {showError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline ml-2 font-Montserrat">{errorMessage}</span>
            <span className="absolute top-0 bottom-0 right-0 px-4 py-3 cursor-pointer" onClick={() => setShowError(false)}>
              <svg className="fill-current h-6 w-6 text-red-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/></svg>
            </span>
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-6 items-center mb-6">
          <div className="relative w-full md:flex-1" ref={fromInputRef}>
            <input
              type="text"
              id="fromStationInput"
              value={fromStation}
              onChange={handleFromInputChange}
              onFocus={handleFromFocus}
              className="peer w-full px-4 py-3 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 rounded-lg bg-white text-gray-700 placeholder-transparent"
              placeholder=" "
              autoComplete="off"
            />
            <label
              htmlFor="fromStationInput"
              className="absolute left-4 text-sm text-gray-500 font-semibold transition-all duration-200
                                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3
                                  peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600 font-Montserrat"
            >
              From
            </label>
            {activeInput === 'from' && filteredFromStations.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white font-Montserrat border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto z-[90]">
                {filteredFromStations.map((station, index) => (
                  <div
                    key={index}
                    onMouseDown={() => handleSelectStation('from', station)}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                  >
                    {station}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="w-full flex justify-center md:w-auto z-10">
            <button
              onClick={handleSwapStations}
              className="bg-white p-2 rounded-full shadow-md text-blue-500 hover:bg-gray-100 transition-colors border border-gray-200"
              aria-label="Swap stations"
            >
              <ArrowRightLeft size={20} />
            </button>
          </div>

          <div className="relative w-full md:flex-1" ref={toInputRef}>
            <label
              htmlFor="toStationInput"
              className="absolute left-4 text-sm text-gray-500 font-semibold transition-all duration-200
                                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3
                                  peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600 font-Montserrat"
            >
              To
            </label>
            <input
              type="text"
              id="toStationInput"
              value={toStation}
              onChange={handleToInputChange}
              onFocus={handleToFocus}
              className="peer w-full px-4 py-3 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 rounded-lg bg-white text-gray-700 placeholder-transparent"
              placeholder=" "
              autoComplete="off"
            />
            {activeInput === 'to' && filteredToStations.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto z-[90]">
                {filteredToStations.map((station, index) => (
                  <div
                    key={index}
                    onMouseDown={() => handleSelectStation('to', station)}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                  >
                    {station}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mt-6 mb-6">
          <div className="flex items-center gap-4 w-full md:flex-1">
            <input
              type="checkbox"
              id="roundTrip"
              checked={isRoundTrip}
              onChange={(e) => setIsRoundTrip(e.target.checked)}
              className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <label htmlFor="roundTrip" className="text-gray-700 font-medium font-Montserrat">Round-trip</label>
          </div>

          <div className="relative w-full md:flex-1 z-20">
            <label
              htmlFor="passengerInput"
              className="absolute left-4 text-sm text-gray-500 font-semibold transition-all duration-200
                                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3
                                  peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600 font-Montserrat"
            >
              Passenger
            </label>
            <input
              type="number"
              id="passengerInput"
              value={passengerCount}
              onChange={handlePassengerChange}
              onFocus={() => setActiveInput(null)}
              min="1"
              max="10"
              className="w-full px-4 py-3 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500 rounded-lg bg-white text-gray-700 placeholder-transparent"
              placeholder=" "
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mt-6 mb-8">
          <div className="relative w-full md:flex-1">
            <label
              htmlFor="departureDateInput"
              className={`absolute left-4 text-sm text-gray-500 font-semibold transition-all duration-200 font-Montserrat
                                     ${departureDate ? 'top-0 text-blue-600' : 'top-3 text-base text-gray-400'}`}
            >
              Departure Date
            </label>
            <DatePicker
              selected={departureDate}
              onChange={(date) => {
                setDepartureDate(date);
                setActiveInput(null);
              }}
              minDate={new Date()}
              dateFormat="EEE, dd MMM yyyy"
              className="w-full px-4 py-4 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500"
              placeholderText=" "
              id="departureDateInput"
              onFocus={() => setActiveInput(null)}
            />
          </div>

          {isRoundTrip && (
            <div className="relative w-full md:flex-1 transition-all duration-300 ease-in-out">
              <label
                htmlFor="returnDateInput"
                className={`absolute left-4 text-sm text-gray-500 font-semibold transition-all duration-200 font-Montserrat
                                       ${returnDate ? 'top-0 text-blue-600' : 'top-3 text-base text-gray-400'}`}
              >
                Return Date
              </label>
              <DatePicker
                selected={returnDate}
                onChange={(date) => {
                  setReturnDate(date);
                  setActiveInput(null);
                }}
                minDate={departureDate || new Date()}
                dateFormat="EEE, dd MMM yyyy"
                className="w-full px-4 py-4 border-b-2 border-gray-200 focus:outline-none focus:border-blue-500"
                placeholderText=" "
                id="returnDateInput"
                onFocus={() => setActiveInput(null)}
              />
            </div>
          )}
        </div>

        <button
          onClick={handleSearchTrains}
          className="w-full py-4 text-white font-semibold text-lg bg-blue-600 hover:bg-blue-700 rounded-full font-Montserrat transition-colors shadow-lg"
        >
          Search for Train
        </button>
      </div>
    </div>
  );
}

export default TrainBookingForm;