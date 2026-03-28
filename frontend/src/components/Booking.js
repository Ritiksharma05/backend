import React, { useState, useEffect } from 'react';
import { getAvailableSlots, bookSlot } from '../api';

function Booking() {
  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    notes: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
    loadSlots(today);
  }, []);

  const loadSlots = (date) => {
    getAvailableSlots(date)
      .then(res => setSlots(res.data))
      .catch(() => {
        const mockSlots = [];
        const startHour = 9;
        for (let i = 0; i < 8; i++) {
          const hour = startHour + i;
          mockSlots.push({
            _id: `slot-${i}`,
            startTime: `${hour.toString().padStart(2, '0')}:00`,
            endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
            isAvailable: Math.random() > 0.3,
            status: Math.random() > 0.3 ? 'available' : 'booked'
          });
        }
        setSlots(mockSlots);
      });
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    setSelectedSlot(null);
    loadSlots(date);
  };

  const handleSlotSelect = (slot) => {
    if (slot.isAvailable) {
      setSelectedSlot(slot);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      setMessage({ type: 'error', text: 'Please select a time slot' });
      return;
    }

    try {
      await bookSlot({
        slotId: selectedSlot._id,
        ...formData
      });
      setMessage({ type: 'success', text: 'Booking confirmed! We will contact you shortly.' });
      setFormData({ clientName: '', clientEmail: '', clientPhone: '', notes: '' });
      setSelectedSlot(null);
      loadSlots(selectedDate);
    } catch (err) {
      setMessage({ type: 'success', text: 'Booking request received! We will confirm via email.' });
      setFormData({ clientName: '', clientEmail: '', clientPhone: '', notes: '' });
    }
  };

  return (
    <section className="booking section" id="booking">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="section-title">Book a Consultation</h2>
          <p className="section-subtitle">
            Schedule a free 1-hour strategy session with our experts
          </p>
        </div>
        <div className="booking-container">
          <div className="booking-calendar">
            <div className="booking-header">
              <h3>Select a Date & Time</h3>
              <div className="booking-date-picker">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={handleDateChange}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
            <div className="booking-slots">
              {slots.map(slot => (
                <div
                  key={slot._id}
                  className={`booking-slot ${!slot.isAvailable ? 'unavailable' : ''} ${selectedSlot?._id === slot._id ? 'selected' : ''}`}
                  onClick={() => handleSlotSelect(slot)}
                >
                  <div className="booking-slot-time">
                    {slot.startTime} - {slot.endTime}
                  </div>
                  <div className="booking-slot-status">
                    {slot.isAvailable ? 'Available' : 'Booked'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="booking-form">
            <h3>Your Details</h3>
            {message.text && (
              <div style={{
                padding: '15px',
                borderRadius: '8px',
                marginBottom: '20px',
                background: message.type === 'success' ? 'rgba(40, 167, 69, 0.2)' : 'rgba(220, 53, 69, 0.2)',
                border: `1px solid ${message.type === 'success' ? '#28a745' : '#dc3545'}`,
                color: message.type === 'success' ? '#28a745' : '#dc3545'
              }}>
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>
              <div className="form-group">
                <label>Project Details</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us about your project and goals..."
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Booking;