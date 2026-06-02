import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [appointments, setAppointments] = useState([])
  const [customers, setCustomers] = useState([])
  const [selectedService, setSelectedService] = useState(null)
  const [selectedBarber, setSelectedBarber] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [modalMessage, setModalMessage] = useState('')
  const [activeTab, setActiveTab] = useState('booking')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Wizard States
  const [step, setStep] = useState(1)
  const [showWizardModal, setShowWizardModal] = useState(false)
  const [tempData, setTempData] = useState({})

  useEffect(() => {
    window.addEventListener('scroll', () => {
      setScrolled(window.scrollY > 50)
    })
    return () => window.removeEventListener('scroll', () => {})
  }, [])

  const services = [
    { id: 1, name: 'Fade Cut', price: 150, duration: 30 },
    { id: 2, name: 'Razor Fade', price: 200, duration: 35 },
    { id: 3, name: 'Hot Towel Shave', price: 180, duration: 25 },
    { id: 4, name: 'Beard Trim', price: 100, duration: 20 },
    { id: 5, name: 'Hair + Beard', price: 280, duration: 50 },
    { id: 6, name: 'Royal Treatment', price: 500, duration: 90 },
    { id: 7, name: 'Kids Cut', price: 120, duration: 25 },
    { id: 8, name: 'Head Shave', price: 150, duration: 30 }
  ]

  const barbers = [
    { id: 1, name: 'Jame', specialty: 'Master Barber', experience: '8 yrs', rating: 5.0 },
    { id: 2, name: 'Kiko', specialty: 'Senior Barber', experience: '6 yrs', rating: 4.9 },
    { id: 3, name: 'Henry', specialty: 'Barber Stylist', experience: '5 yrs', rating: 4.8 },
    { id: 4, name: 'Jenny', specialty: 'Lady Barber', experience: '4 yrs', rating: 4.9 },
    { id: 5, name: 'Kath', specialty: 'Barber Artist', experience: '3 yrs', rating: 4.7 }
  ]

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
    '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM'
  ]

  // Start Wizard
  const startBooking = () => {
    setStep(1)
    setTempData({})
    setShowWizardModal(true)
  }

  // Next Step
  const nextStep = () => {
    if (step === 1 && (!customerName || !customerPhone)) {
      alert('Please enter your name and phone number!')
      return
    }
    if (step === 1) {
      setTempData({ ...tempData, customerName, customerPhone })
      setStep(2)
    } else if (step === 2 && !selectedService) {
      alert('Please select a service!')
      return
    } else if (step === 2) {
      setTempData({ ...tempData, service: selectedService })
      setStep(3)
    } else if (step === 3 && !selectedBarber) {
      alert('Please select a barber!')
      return
    } else if (step === 3) {
      setTempData({ ...tempData, barber: selectedBarber })
      setStep(4)
    } else if (step === 4 && (!selectedDate || !selectedTime)) {
      alert('Please select date and time!')
      return
    } else if (step === 4) {
      setTempData({ ...tempData, date: selectedDate, time: selectedTime })
      setStep(5)
    }
  }

  // Previous Step
  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  // Submit Booking
  const submitBooking = () => {
    const newAppointment = {
      id: Date.now(),
      customerName: tempData.customerName,
      customerPhone: tempData.customerPhone,
      service: tempData.service,
      barber: tempData.barber,
      date: tempData.date,
      time: tempData.time,
      status: 'Pending',
      timestamp: new Date().toLocaleString()
    }

    setAppointments([newAppointment, ...appointments])
    
    const existingCustomer = customers.find(c => c.phone === tempData.customerPhone)
    if (!existingCustomer) {
      setCustomers([...customers, { name: tempData.customerName, phone: tempData.customerPhone, visits: 1, lastVisit: new Date().toLocaleString() }])
    } else {
      setCustomers(customers.map(c => 
        c.phone === tempData.customerPhone 
          ? { ...c, visits: c.visits + 1, lastVisit: new Date().toLocaleString() }
          : c
      ))
    }

    // Clear form
    setCustomerName('')
    setCustomerPhone('')
    setSelectedService(null)
    setSelectedBarber(null)
    setSelectedDate('')
    setSelectedTime('')
    setShowWizardModal(false)
    setStep(1)
    setModalMessage('Appointment booked successfully!')
    setShowModal(true)
    setTimeout(() => setShowModal(false), 3000)
  }

  // Close Wizard
  const closeWizard = () => {
    setShowWizardModal(false)
    setStep(1)
    setSelectedService(null)
    setSelectedBarber(null)
    setSelectedDate('')
    setSelectedTime('')
    setCustomerName('')
    setCustomerPhone('')
  }

  const completeAppointment = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'Completed' } : apt
    ))
  }

  const cancelAppointment = (id) => {
    setAppointments(appointments.filter(apt => apt.id !== id))
  }

  const totalAppointments = appointments.length
  const completedAppointments = appointments.filter(a => a.status === 'Completed').length
  const totalRevenue = appointments
    .filter(a => a.status === 'Completed')
    .reduce((sum, a) => sum + (a.service?.price || 0), 0)

  return (
    <div className="app">
      {/* Fixed Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-brand">
            <div className="brand-icon">⚡</div>
            <div className="brand-text">
              <span className="brand-name">THE DEN</span>
              <span className="brand-tagline">BARBERSHOP</span>
            </div>
          </div>
          
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span></span><span></span><span></span>
          </button>
          
          <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <button className={`nav-link ${activeTab === 'booking' ? 'active' : ''}`} onClick={() => { setActiveTab('booking'); setMobileMenuOpen(false); }}>BOOK</button>
            <button className={`nav-link ${activeTab === 'appointments' ? 'active' : ''}`} onClick={() => { setActiveTab('appointments'); setMobileMenuOpen(false); }}>APPOINTMENTS</button>
            <button className={`nav-link ${activeTab === 'services' ? 'active' : ''}`} onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}>SERVICES</button>
            <button className={`nav-link ${activeTab === 'barbers' ? 'active' : ''}`} onClick={() => { setActiveTab('barbers'); setMobileMenuOpen(false); }}>BARBERS</button>
            <button className={`nav-link ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => { setActiveTab('customers'); setMobileMenuOpen(false); }}>CLIENTS</button>
          </div>
          
          <div className="nav-stats">
            <div className="nav-stat">
              <span>₱{totalRevenue}</span>
              <small>REVENUE</small>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main">
        <div className="container">
          {/* Hero */}
          <div className="hero">
            <div className="hero-badge">✪ EST. 2024 ✪</div>
            <h1 className="hero-title">GET THE<br /><span>FRESHEST CUT</span></h1>
            <p className="hero-desc">Premium barbershop experience. Walk out looking sharp, feeling confident.</p>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">{totalAppointments}+</div>
                <div>APPOINTMENTS</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">{completedAppointments}+</div>
                <div>HAPPY CLIENTS</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">{barbers.length}</div>
                <div>EXPERT BARBERS</div>
              </div>
            </div>
            <button className="book-now-btn" onClick={startBooking}>✪ BOOK NOW ✪</button>
          </div>

          {/* Appointments Section */}
          {activeTab === 'appointments' && (
            <div className="appointments-section">
              <div className="section-header">
                <h2>✪ APPOINTMENTS ✪</h2>
              </div>
              {appointments.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">⚡</div>
                  <h3>NO APPOINTMENTS YET</h3>
                  <p>Book your first cut and look fresh</p>
                  <button className="book-now-small" onClick={startBooking}>BOOK NOW</button>
                </div>
              ) : (
                <div className="appointments-grid">
                  {appointments.map(apt => (
                    <div key={apt.id} className={`appointment-card ${apt.status === 'Completed' ? 'completed' : 'pending'}`}>
                      <div className="apt-header">
                        <span className="apt-id">#{apt.id.toString().slice(-6)}</span>
                        <span className={`apt-status ${apt.status.toLowerCase()}`}>{apt.status}</span>
                      </div>
                      <div className="apt-body">
                        <div className="apt-row"><span className="apt-label">CLIENT:</span><span>{apt.customerName}</span></div>
                        <div className="apt-row"><span className="apt-label">SERVICE:</span><span>{apt.service.name} (₱{apt.service.price})</span></div>
                        <div className="apt-row"><span className="apt-label">BARBER:</span><span>{apt.barber.name}</span></div>
                        <div className="apt-row"><span className="apt-label">WHEN:</span><span>{apt.date} at {apt.time}</span></div>
                      </div>
                      {apt.status === 'Pending' && (
                        <div className="apt-actions">
                          <button className="btn-complete" onClick={() => completeAppointment(apt.id)}>✓ COMPLETE</button>
                          <button className="btn-cancel" onClick={() => cancelAppointment(apt.id)}>✗ CANCEL</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Services Section */}
          {activeTab === 'services' && (
            <div className="services-section">
              <div className="section-header">
                <h2>✪ OUR SERVICES ✪</h2>
              </div>
              <div className="services-grid">
                {services.map(service => (
                  <div key={service.id} className="service-card">
                    <div className="service-icon">✂️</div>
                    <h3>{service.name}</h3>
                    <div className="service-price">₱{service.price}</div>
                    <div className="service-time">⏱ {service.duration} mins</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Barbers Section */}
          {activeTab === 'barbers' && (
            <div className="barbers-section">
              <div className="section-header">
                <h2>✪ MEET THE CREW ✪</h2>
              </div>
              <div className="barbers-grid">
                {barbers.map(barber => (
                  <div key={barber.id} className="barber-card">
                    <div className="barber-avatar">💈</div>
                    <h3>{barber.name}</h3>
                    <div className="barber-title">{barber.specialty}</div>
                    <div className="barber-stats-info">
                      <span>★ {barber.rating}</span>
                      <span>📅 {barber.experience}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customers Section */}
          {activeTab === 'customers' && (
            <div className="customers-section">
              <div className="section-header">
                <h2>✪ LOYAL CLIENTS ✪</h2>
              </div>
              {customers.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">👥</div>
                  <h3>NO CLIENTS YET</h3>
                  <p>Customers will appear after booking</p>
                </div>
              ) : (
                <div className="customers-list">
                  {customers.map((customer, idx) => (
                    <div key={idx} className="customer-card">
                      <div className="customer-avatar">{customer.name.charAt(0)}</div>
                      <div className="customer-info">
                        <div className="customer-name">{customer.name}</div>
                        <div className="customer-phone">📞 {customer.phone}</div>
                      </div>
                      <div className="customer-stats-info">
                        <div>📊 {customer.visits} visits</div>
                        <div>🕒 {customer.lastVisit}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">⚡ THE DEN BARBERSHOP ⚡</div>
          <div className="footer-tagline">"Where men become gentlemen"</div>
          <div className="footer-copy">© 2024 The Den Barbershop | All rights reserved</div>
        </div>
      </footer>

      {/* WIZARD MODAL - Step by Step Booking */}
      {showWizardModal && (
        <div className="wizard-overlay" onClick={closeWizard}>
          <div className="wizard-modal" onClick={(e) => e.stopPropagation()}>
            {/* Progress Bar */}
            <div className="wizard-progress">
              <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
                <div className="step-number">1</div>
                <div className="step-label">Client Info</div>
              </div>
              <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
              <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
                <div className="step-number">2</div>
                <div className="step-label">Service</div>
              </div>
              <div className={`progress-line ${step >= 3 ? 'active' : ''}`}></div>
              <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                <div className="step-number">3</div>
                <div className="step-label">Barber</div>
              </div>
              <div className={`progress-line ${step >= 4 ? 'active' : ''}`}></div>
              <div className={`progress-step ${step >= 4 ? 'active' : ''}`}>
                <div className="step-number">4</div>
                <div className="step-label">Schedule</div>
              </div>
              <div className={`progress-line ${step >= 5 ? 'active' : ''}`}></div>
              <div className={`progress-step ${step >= 5 ? 'active' : ''}`}>
                <div className="step-number">5</div>
                <div className="step-label">Confirm</div>
              </div>
            </div>

            {/* Step Content */}
            <div className="wizard-content">
              {/* Step 1: Client Info */}
              {step === 1 && (
                <div className="step-content">
                  <h2>👤 CLIENT INFORMATION</h2>
                  <p>Please enter your details to continue</p>
                  <div className="step-form">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      autoFocus
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Select Service */}
              {step === 2 && (
                <div className="step-content">
                  <h2>✂️ SELECT SERVICE</h2>
                  <p>Choose the service you want</p>
                  <div className="step-options">
                    {services.map(service => (
                      <div 
                        key={service.id} 
                        className={`option-card ${selectedService?.id === service.id ? 'selected' : ''}`}
                        onClick={() => setSelectedService(service)}
                      >
                        <div className="option-icon">✂️</div>
                        <div className="option-info">
                          <div className="option-name">{service.name}</div>
                          <div className="option-price">₱{service.price}</div>
                        </div>
                        <div className="option-time">{service.duration}min</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Select Barber */}
              {step === 3 && (
                <div className="step-content">
                  <h2>💈 SELECT BARBER</h2>
                  <p>Choose your preferred barber</p>
                  <div className="step-options barber-options">
                    {barbers.map(barber => (
                      <div 
                        key={barber.id} 
                        className={`option-card ${selectedBarber?.id === barber.id ? 'selected' : ''}`}
                        onClick={() => setSelectedBarber(barber)}
                      >
                        <div className="option-icon">💈</div>
                        <div className="option-info">
                          <div className="option-name">{barber.name}</div>
                          <div className="option-specialty">{barber.specialty}</div>
                          <div className="option-rating">★ {barber.rating}</div>
                        </div>
                        <div className="option-exp">{barber.experience}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Select Schedule */}
              {step === 4 && (
                <div className="step-content">
                  <h2>📅 SELECT SCHEDULE</h2>
                  <p>Choose your preferred date and time</p>
                  <div className="step-form">
                    <input 
                      type="date" 
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                    />
                    <div className="time-grid">
                      {timeSlots.map(time => (
                        <div 
                          key={time} 
                          className={`time-option ${selectedTime === time ? 'selected' : ''}`}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Confirmation */}
              {step === 5 && (
                <div className="step-content confirm-step">
                  <h2>✓ CONFIRM BOOKING</h2>
                  <p>Please review your appointment details</p>
                  <div className="confirm-details">
                    <div className="confirm-row">
                      <span className="confirm-label">Client:</span>
                      <span className="confirm-value">{tempData.customerName}</span>
                    </div>
                    <div className="confirm-row">
                      <span className="confirm-label">Phone:</span>
                      <span className="confirm-value">{tempData.customerPhone}</span>
                    </div>
                    <div className="confirm-row">
                      <span className="confirm-label">Service:</span>
                      <span className="confirm-value">{tempData.service?.name} (₱{tempData.service?.price})</span>
                    </div>
                    <div className="confirm-row">
                      <span className="confirm-label">Barber:</span>
                      <span className="confirm-value">{tempData.barber?.name}</span>
                    </div>
                    <div className="confirm-row">
                      <span className="confirm-label">Schedule:</span>
                      <span className="confirm-value">{tempData.date} at {tempData.time}</span>
                    </div>
                    <div className="confirm-total">
                      <span>TOTAL:</span>
                      <span>₱{tempData.service?.price || 0}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Wizard Actions */}
            <div className="wizard-actions">
              {step > 1 && (
                <button className="wizard-btn back" onClick={prevStep}>
                  ← BACK
                </button>
              )}
              {step < 5 ? (
                <button className="wizard-btn next" onClick={nextStep}>
                  NEXT →
                </button>
              ) : (
                <button className="wizard-btn submit" onClick={submitBooking}>
                  ✓ SUBMIT BOOKING
                </button>
              )}
              <button className="wizard-btn cancel" onClick={closeWizard}>
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showModal && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">✓</div>
            <h3>SUCCESS!</h3>
            <p>{modalMessage}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App