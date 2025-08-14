import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// Anggap saja ini adalah data pengguna yang valid untuk simulasi
const VALID_EMAIL = 'user@example.com';
const VALID_PASSWORD = 'adminganteng';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Reset pesan setiap kali form disubmit
    setErrorMessage('');
    setSuccessMessage('');

    // Logika otentikasi
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      setSuccessMessage('Login berhasil! Mengalihkan Anda...');
      const userData = {
        email: email, 
        name: email.split('@')[0], 
      };
      onLogin(userData); 
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } else {
      
      setErrorMessage('The email or password you entered is incorrect.');
    }
  };

  return (
    <div className="container mt-20 flex items-center justify-center bg-white">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 font-Montserrat">
          Sign In
        </h2>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {/* Input Email */}
          <div>
            <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 font-Montserrat">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="relative block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Input Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 font-Montserrat">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="relative block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Pesan Error */}
          {errorMessage && (
            <div className="text-sm text-center text-red-600 bg-red-100 p-2 rounded-md font-Poppins">
              {errorMessage}
            </div>
          )}

          {/* Pesan Sukses */}
          {successMessage && (
            <div className="text-sm text-center text-green-600 bg-green-100 p-2 rounded-md font-Poppins">
              {successMessage}
            </div>
          )}

          {/* Opsi Lupa Password */}
          <div className="flex items-center justify-end">
            <div className="text-sm">
              <Link to="/forgot-password" className="font-medium text-blue-600 hover:text-blue-500 font-Montserrat">
                Forgot the password?
              </Link>
            </div>
          </div>

          {/* Tombol Sign In */}
          <div>
            <button
              type="submit"
              className="relative flex justify-center w-full px-4 py-2 text-sm font-Montserrat font-medium text-white bg-blue-600 border border-transparent rounded-md group hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Sign in
            </button>
          </div>
        </form>

        {/* Tautan Belum Punya Akun */}
        <div className="text-sm text-center mt-6">
          <p className="text-gray-600">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500 font-Montserrat">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
