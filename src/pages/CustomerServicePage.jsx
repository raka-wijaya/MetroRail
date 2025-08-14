import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowLeft, ChevronDown } from 'lucide-react';

function CustomerServicePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const MAX_MESSAGE_LENGTH = 150;

  const faqItems = [
    {
      question: "How do I book a train ticket?",
      answer: "You can book tickets by searching for routes and departure dates on the main page, selecting a suitable schedule, and following the payment steps until confirmation."
    },
    {
      question: "Can I cancel or change my order?",
      answer: "Ticket cancellations or changes are subject to train operator policies and MetroRail terms and conditions. You can check these in the 'My Bookings' section or contact our customer service for further assistance."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept various popular payment methods such as bank transfer, credit/debit cards, and several e-wallet services."
    },
    {
      question: "What should I do if I don't receive my e-ticket?",
      answer: "Check your spam/junk email folder. If it's still missing, make sure you've completed your payment. Contact us immediately with your order details."
    },
    {
      question: "What if there is a problem during train departure?",
      answer: "For issues directly related to train operations (e.g., delays, schedule changes), please contact the relevant train operator. However, we will try to provide up-to-date information in the app whenever possible."
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    // untuk membatasi jumlah karakter pada pesan
    if (name === 'message' && value.length > MAX_MESSAGE_LENGTH) {
      setFormData(prevState => ({ ...prevState, [name]: value.substring(0, MAX_MESSAGE_LENGTH) }));
    } else {
      setFormData(prevState => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulir Kontak Dikirim:', formData);
    setIsSubmitted(true);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="mt-20 bg-gray-100 font-sans text-gray-800">
      <div className="container mx-auto px-4 py-6 md:px-8 md:py-8 lg:px-12 lg:py-10">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium font-Montserrat"
            >
              <ArrowLeft size={20} className="mr-2" /> Return
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center flex-grow font-Montserrat">
              Help Center & Customer Service
            </h1>
            <div className="w-20 md:w-32"></div> {/* Spacer */}
          </div>

          {/* Bagian Komitmen Kami */}
          <section className="text-center mb-12 bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h2 className="text-xl md:text-2xl font-bold text-blue-800 mb-3 font-Montserrat">Our Commitment</h2>
            <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto font-Montserrat">
              We are committed to providing the best possible train ticket booking experience. Our customer service team is ready to assist you with any questions or issues you may have.
            </p>
          </section>

          {/* Bagian FAQ */}
          <section className="mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center font-Montserrat">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              {faqItems.map((item, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 cursor-pointer" onClick={() => toggleFaq(index)}>
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg text-gray-800 font-Poppins">{item.question}</h3>
                    <ChevronDown size={20} className={`text-gray-600 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                  </div>
                  {openFaq === index && (
                    <p className="text-gray-600 mt-2 pt-2 border-t border-gray-100 font-Poppins">{item.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Bagian Hubungi Kami & Formulir */}
          <section className="mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center font-Montserrat">
              Need More Help?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Detail Kontak */}
              <div className="bg-blue-600 text-white p-6 rounded-lg shadow-md flex flex-col justify-center items-start space-y-4">
                <h3 className="text-lg font-semibold mb-2 font-Montserrat">Contact Information</h3>
                <div className="flex items-center">
                  <Mail size={20} className="mr-3" />
                  <a href="mailto:support@metrorail.com" className="hover:underline font-Montserrat">support@metrorail.com</a>
                </div>
                <div className="flex items-center">
                  <Phone size={20} className="mr-3" />
                  <a href="tel:+6281234567890" className="hover:underline font-Montserrat">+62 812-345-67890</a>
                </div>
                <div className="flex items-center">
                  <MapPin size={55} className="mr-3 font-Montserrat" />
                  <span>Jl. Raya Kereta Api No. 123, Stasiun Baru Subdistrict, Fast Track District, Central Jakarta City, DKI Jakarta 10120 Indonesia</span>
                </div>
                <p className="text-sm mt-4 font-Montserrat">Operating Hours: Monday - Friday, 08:00 - 17:00 WIB</p>
              </div>

              {/* Formulir Kontak */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 font-Montserrat">Send Us a Message</h3>
                {isSubmitted ? (
                  <div className="bg-green-100 border border-green-400 font-Montserrat text-green-700 px-4 py-3 rounded relative text-center" role="alert">
                    <span className="block sm:inline font-Montserrat">Your message has been sent successfully! We will contact you as soon as possible.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 font-Montserrat">Full name</label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 font-Montserrat">E-mail</label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 font-Montserrat">Subject</label>
                      <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 font-Montserrat">Your Message</label>
                      <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        maxLength={MAX_MESSAGE_LENGTH} 
                      ></textarea>
                      {/* Tampilan hitungan karakter */}
                      <p className="text-right text-xs text-gray-500 mt-1 font-Montserrat">
                        {formData.message.length}/{MAX_MESSAGE_LENGTH} character
                      </p>
                    </div>
                    <div className="text-right">
                      <button type="submit"
                        className="inline-flex justify-center font-Montserrat py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                      >
                        Send message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default CustomerServicePage;
