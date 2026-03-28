import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FaHome, FaServicestack, FaBriefcase, FaCalendarAlt, FaEnvelope,
  FaEdit, FaTrash, FaPlus, FaSignOutAlt, FaCog, FaStar, FaComments, FaBell, FaImage
} from 'react-icons/fa';
import {
  loginAdmin, registerAdmin, getServices, createService, updateService, deleteService,
  getPortfolio, createPortfolio, updatePortfolio, deletePortfolio,
  getAllSlots, createSlots, updateSlot, deleteSlot,
  getContact, updateContact, getHero, updateHero, getWhyChooseUs, updateWhyChooseUs,
  getMessages, updateMessage, deleteMessage, getMessageStats,
  getBookingStats
} from '../api';
import API from '../api';
import { initializeSocket } from '../api/socket';
import { useBookingsSocket, useMessagesSocket } from '../hooks/useSocket';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('piksora_token');
    if (token) {
      setIsAuthenticated(true);
      initializeSocket();
    }
    setLoading(false);
  }, []);

  if (loading) return <div style={{ padding: '50px', textAlign: 'center', color: '#D4AF37' }}>Loading...</div>;

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  const handleLogout = () => {
    localStorage.removeItem('piksora_token');
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">PIKSORA Admin</div>
        <ul className="admin-nav">
          <li><Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}><FaHome /> Dashboard</Link></li>
          <li><Link to="/admin/hero" className={location.pathname === '/admin/hero' ? 'active' : ''}><FaStar /> Hero</Link></li>
          <li><Link to="/admin/services" className={location.pathname === '/admin/services' ? 'active' : ''}><FaServicestack /> Services</Link></li>
          <li><Link to="/admin/portfolio" className={location.pathname === '/admin/portfolio' ? 'active' : ''}><FaBriefcase /> Portfolio</Link></li>
          <li><Link to="/admin/bookings" className={location.pathname === '/admin/bookings' ? 'active' : ''}><FaCalendarAlt /> Bookings</Link></li>
          <li><Link to="/admin/messages" className={location.pathname === '/admin/messages' ? 'active' : ''}><FaComments /> Messages</Link></li>
          <li><Link to="/admin/contact" className={location.pathname === '/admin/contact' ? 'active' : ''}><FaEnvelope /> Contact</Link></li>
          <li><Link to="/admin/why-us" className={location.pathname === '/admin/why-us' ? 'active' : ''}><FaCog /> Why Us</Link></li>
          <li><Link to="/admin/images" className={location.pathname === '/admin/images' ? 'active' : ''}><FaImage /> Images</Link></li>
          <li><button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', padding: '15px 25px', width: '100%', textAlign: 'left', fontSize: '0.95rem' }}><FaSignOutAlt /> Logout</button></li>
        </ul>
      </aside>
      <main className="admin-content">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/hero" element={<AdminHero />} />
          <Route path="/services" element={<AdminServices />} />
          <Route path="/portfolio" element={<AdminPortfolio />} />
          <Route path="/bookings" element={<AdminBookings />} />
          <Route path="/messages" element={<AdminMessages />} />
          <Route path="/contact" element={<AdminContact />} />
          <Route path="/why-us" element={<AdminWhyUs />} />
          <Route path="/images" element={<AdminImages />} />
        </Routes>
      </main>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      let res;
      if (isRegister) {
        res = await registerAdmin(formData);
      } else {
        res = await loginAdmin({ email: formData.email, password: formData.password });
      }
      
      if (res.data.token) {
        localStorage.setItem('piksora_token', res.data.token);
        onLogin();
      } else {
        setError('No token received from server');
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || `Server error: ${err.response.status}`);
      } else if (err.request) {
        setError('No response from server. Check if backend is running on port 5000.');
      } else {
        setError('Error: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #072a29, #0B3D3B, #0f4d4a)'
    }}>
      <div style={{
        background: 'rgba(11, 61, 59, 0.5)',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        borderRadius: '12px',
        padding: '50px',
        width: '100%',
        maxWidth: '450px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#D4AF37', fontFamily: 'Playfair Display, serif' }}>
          {isRegister ? 'Create Admin' : 'Admin Login'}
        </h2>
        {error && <div style={{ padding: '10px', background: 'rgba(220, 53, 69, 0.2)', border: '1px solid #dc3545', borderRadius: '8px', color: '#dc3545', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label>Username</label>
              <input type="text" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} placeholder="admin" required />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="admin@piksora.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '20px' }} disabled={loading}>
            {loading ? 'Processing...' : (isRegister ? 'Create Account' : 'Sign In')}
          </button>
          <p style={{ textAlign: 'center', color: 'var(--gray-400)' }}>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={() => { setIsRegister(!isRegister); setError(''); }} style={{ background: 'none', border: 'none', color: '#D4AF37', cursor: 'pointer', fontWeight: '600' }}>
              {isRegister ? 'Sign In' : 'Register'}
            </button>
          </p>
          <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--gray-400)' }}>
            <strong>Default Admin Credentials:</strong><br />
            Email: admin@piksora.com<br />
            Password: admin123
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [stats, setStats] = useState({
    services: 0,
    bookings: { total: 0, pending: 0 },
    messages: { total: 0, unread: 0 },
    portfolio: 0
  });
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [servicesRes, bookingsRes, messagesRes, portfolioRes] = await Promise.all([
        getServices(),
        getBookingStats(),
        getMessageStats(),
        getPortfolio()
      ]);
      
      setStats({
        services: servicesRes.data.length,
        bookings: bookingsRes.data,
        messages: messagesRes.data,
        portfolio: portfolioRes.data.length
      });
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  // Real-time updates for bookings
  const handleBookingUpdate = useCallback((type, data) => {
    loadStats();
    if (type === 'created') {
      setNotifications(prev => [{
        id: Date.now(),
        type: 'booking',
        message: `New booking from ${data.clientName}`,
        time: new Date().toLocaleTimeString()
      }, ...prev.slice(0, 4)]);
    }
  }, []);

  // Real-time updates for messages
  const handleMessageUpdate = useCallback((type, data) => {
    loadStats();
    if (type === 'received') {
      setNotifications(prev => [{
        id: Date.now(),
        type: 'message',
        message: `New message from ${data.name}`,
        time: new Date().toLocaleTimeString()
      }, ...prev.slice(0, 4)]);
    }
  }, []);

  useBookingsSocket(handleBookingUpdate);
  useMessagesSocket(handleMessageUpdate);

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Dashboard</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaBell style={{ color: '#D4AF37' }} />
          <span style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>
            {notifications.length > 0 ? `${notifications.length} new` : 'No new notifications'}
          </span>
        </div>
      </div>
      
      {/* Real-time Notifications */}
      {notifications.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          {notifications.map((notif) => (
            <div key={notif.id} style={{
              padding: '12px 20px',
              background: 'rgba(212, 175, 55, 0.1)',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              borderRadius: '8px',
              marginBottom: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ color: 'var(--gray-300)' }}>
                <FaBell style={{ color: '#D4AF37', marginRight: '10px' }} />
                {notif.message}
              </span>
              <span style={{ color: 'var(--gray-500)', fontSize: '0.8rem' }}>{notif.time}</span>
            </div>
          ))}
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
        {[
          { label: 'Services', value: stats.services, icon: <FaServicestack /> },
          { label: 'Portfolio', value: stats.portfolio, icon: <FaBriefcase /> },
          { label: 'Bookings', value: stats.bookings?.total || 0, icon: <FaCalendarAlt />, sub: `${stats.bookings?.pending || 0} pending` },
          { label: 'Messages', value: stats.messages?.total || 0, icon: <FaComments />, sub: `${stats.messages?.unread || 0} unread` }
        ].map((stat, idx) => (
          <div key={idx} style={{
            background: 'rgba(11, 61, 59, 0.3)',
            border: '1px solid rgba(212, 175, 55, 0.1)',
            borderRadius: '12px',
            padding: '25px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', color: '#D4AF37', marginBottom: '10px' }}>{stat.icon}</div>
            <div style={{ fontSize: '2.5rem', fontFamily: 'Playfair Display, serif', color: '#D4AF37', marginBottom: '5px' }}>{stat.value}</div>
            <div style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>{stat.label}</div>
            {stat.sub && <div style={{ color: 'var(--gold)', fontSize: '0.8rem', marginTop: '5px' }}>{stat.sub}</div>}
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h2>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          <Link to="/admin/services" style={{ padding: '20px', background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '8px', textAlign: 'center', color: '#D4AF37', textDecoration: 'none' }}>
            <FaPlus style={{ marginBottom: '10px', fontSize: '1.5rem' }} /><br />Add Service
          </Link>
          <Link to="/admin/portfolio" style={{ padding: '20px', background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '8px', textAlign: 'center', color: '#D4AF37', textDecoration: 'none' }}>
            <FaPlus style={{ marginBottom: '10px', fontSize: '1.5rem' }} /><br />Add Portfolio
          </Link>
          <Link to="/admin/bookings" style={{ padding: '20px', background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '8px', textAlign: 'center', color: '#D4AF37', textDecoration: 'none' }}>
            <FaPlus style={{ marginBottom: '10px', fontSize: '1.5rem' }} /><br />Add Time Slots
          </Link>
        </div>
      </div>
    </div>
  );
}

function AdminHero() {
  const [hero, setHero] = useState({
    title: 'Elevate Your Brand',
    subtitle: 'PIKSORA',
    description: 'We craft premium digital experiences.',
    ctaText: 'Start Your Journey',
    secondaryCtaText: 'View Our Work'
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getHero().then(res => setHero(res.data)).catch(() => {});
  }, []);

  const handleSave = async () => {
    try {
      await updateHero(hero);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {}
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Hero Section</h1>
      </div>
      {saved && <div style={{ padding: '15px', background: 'rgba(40, 167, 69, 0.2)', border: '1px solid #28a745', borderRadius: '8px', color: '#28a745', marginBottom: '20px' }}>Changes saved successfully!</div>}
      <div className="admin-card">
        <div className="form-group">
          <label>Title</label>
          <input value={hero.title} onChange={(e) => setHero({ ...hero, title: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Subtitle</label>
          <input value={hero.subtitle} onChange={(e) => setHero({ ...hero, subtitle: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={hero.description} onChange={(e) => setHero({ ...hero, description: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Primary CTA Text</label>
          <input value={hero.ctaText} onChange={(e) => setHero({ ...hero, ctaText: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Secondary CTA Text</label>
          <input value={hero.secondaryCtaText} onChange={(e) => setHero({ ...hero, secondaryCtaText: e.target.value })} />
        </div>
        <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
}

function AdminServices() {
  const [services, setServices] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', icon: 'star', features: '', priceInINR: 0, category: 'General' });

  useEffect(() => { loadServices(); }, []);

  const loadServices = () => {
    getServices().then(res => setServices(res.data)).catch(() => {});
  };

  const handleSave = async () => {
    const data = { 
      ...form, 
      features: form.features.split('\n').filter(f => f.trim()),
      priceInINR: parseInt(form.priceInINR) || 0
    };
    if (editing) {
      await updateService(editing, data);
    } else {
      await createService(data);
    }
    setForm({ title: '', description: '', icon: 'star', features: '', priceInINR: 0, category: 'General' });
    setEditing(null);
    loadServices();
  };

  const handleEdit = (service) => {
    setEditing(service._id);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon,
      features: service.features.join('\n'),
      priceInINR: service.priceInINR || 0,
      category: service.category || 'General'
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this service?')) {
      await deleteService(id);
      loadServices();
    }
  };

  const formatPrice = (price) => {
    if (!price || price === 0) return 'Contact for pricing';
    return `₹${price.toLocaleString('en-IN')}`;
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Manage Services</h1>
      </div>
      <div className="admin-card">
        <h2>{editing ? 'Edit Service' : 'Add New Service'}</h2>
        <div className="form-group">
          <label>Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Service name" />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Service description" />
        </div>
        <div className="form-group">
          <label>Icon (star, rocket, palette, chart, bullhorn, code)</label>
          <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="General, Marketing, Development" />
        </div>
        <div className="form-group">
          <label>Price (INR)</label>
          <input type="number" value={form.priceInINR} onChange={(e) => setForm({ ...form, priceInINR: e.target.value })} placeholder="25000" />
          <small style={{ color: 'var(--gray-400)' }}>Enter amount in INR (e.g., 25000 for ₹25,000)</small>
        </div>
        <div className="form-group">
          <label>Features (one per line)</label>
          <textarea value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="Feature 1&#10;Feature 2&#10;Feature 3" />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-primary" onClick={handleSave}>{editing ? 'Update' : 'Add'} Service</button>
          {editing && <button className="btn btn-secondary" onClick={() => { setEditing(null); setForm({ title: '', description: '', icon: 'star', features: '', priceInINR: 0, category: 'General' }); }}>Cancel</button>}
        </div>
      </div>
      <div className="admin-card">
        <h2>All Services</h2>
        <table className="admin-table">
          <thead><tr><th>Title</th><th>Category</th><th>Price (INR)</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {services.map(s => (
              <tr key={s._id}>
                <td>{s.title}</td>
                <td>{s.category}</td>
                <td>{formatPrice(s.priceInINR)}</td>
                <td>{s.isActive ? 'Active' : 'Inactive'}</td>
                <td className="admin-actions">
                  <button className="admin-btn admin-btn-edit" onClick={() => handleEdit(s)}><FaEdit /></button>
                  <button className="admin-btn admin-btn-delete" onClick={() => handleDelete(s._id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminPortfolio() {
  const [portfolios, setPortfolios] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', category: '', client: '', image: null });
  const [preview, setPreview] = useState(null);

  useEffect(() => { loadPortfolio(); }, []);

  const loadPortfolio = () => {
    getPortfolio().then(res => setPortfolios(res.data)).catch(() => {});
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    const data = new FormData();
    data.append('title', form.title);
    data.append('description', form.description);
    data.append('category', form.category);
    data.append('client', form.client);
    if (form.image) data.append('image', form.image);

    if (editing) {
      await updatePortfolio(editing, data);
    } else {
      await createPortfolio(data);
    }
    setForm({ title: '', description: '', category: '', client: '', image: null });
    setPreview(null);
    setEditing(null);
    loadPortfolio();
  };

  const handleEdit = (item) => {
    setEditing(item._id);
    setForm({ title: item.title, description: item.description, category: item.category, client: item.client || '', image: null });
    if (item.image) setPreview(item.image.startsWith('http') ? item.image : `${API_BASE}${item.image}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this portfolio item?')) {
      await deletePortfolio(id);
      loadPortfolio();
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Manage Portfolio</h1>
      </div>
      <div className="admin-card">
        <h2>{editing ? 'Edit Portfolio' : 'Add New Project'}</h2>
        <div className="form-group">
          <label>Project Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Branding, Development, Marketing" />
        </div>
        <div className="form-group">
          <label>Client Name</label>
          <input value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Project Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} style={{ color: 'var(--gray-300)' }} />
          {preview && <img src={preview} alt="Preview" style={{ maxWidth: '200px', marginTop: '10px', borderRadius: '8px' }} />}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-primary" onClick={handleSave}>{editing ? 'Update' : 'Add'} Project</button>
          {editing && <button className="btn btn-secondary" onClick={() => { setEditing(null); setForm({ title: '', description: '', category: '', client: '', image: null }); setPreview(null); }}>Cancel</button>}
        </div>
      </div>
      <div className="admin-card">
        <h2>All Projects</h2>
        <table className="admin-table">
          <thead><tr><th>Title</th><th>Category</th><th>Client</th><th>Actions</th></tr></thead>
          <tbody>
            {portfolios.map(p => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>{p.client}</td>
                <td className="admin-actions">
                  <button className="admin-btn admin-btn-edit" onClick={() => handleEdit(p)}><FaEdit /></button>
                  <button className="admin-btn admin-btn-delete" onClick={() => handleDelete(p._id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminBookings() {
  const [slots, setSlots] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [count, setCount] = useState(8);

  const loadSlots = useCallback(() => {
    getAllSlots({ date }).then(res => setSlots(res.data)).catch(() => {});
  }, [date]);

  useEffect(() => { loadSlots(); }, [loadSlots]);

  // Real-time booking updates
  const handleBookingUpdate = useCallback(() => {
    loadSlots();
  }, [loadSlots]);

  useBookingsSocket(handleBookingUpdate);

  const handleCreate = async () => {
    await createSlots({ date, startTime, count });
    loadSlots();
  };

  const handleToggle = async (slot) => {
    const newStatus = slot.status === 'confirmed' ? 'available' : 'confirmed';
    await updateSlot(slot._id, { status: newStatus });
    loadSlots();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this slot?')) {
      await deleteSlot(id);
      loadSlots();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return '#28a745';
      case 'pending': return '#ffc107';
      case 'confirmed': return '#D4AF37';
      case 'completed': return '#17a2b8';
      default: return 'var(--gray-400)';
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Manage Bookings</h1>
      </div>
      <div className="admin-card">
        <h2>Create Time Slots</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '20px' }}>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Start Time</label>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Number of Slots</label>
            <input type="number" value={count} onChange={(e) => setCount(parseInt(e.target.value))} min="1" max="12" />
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleCreate}><FaPlus style={{ marginRight: '8px' }} />Generate Slots</button>
      </div>
      <div className="admin-card">
        <h2>Slots for {date}</h2>
        <table className="admin-table">
          <thead><tr><th>Time</th><th>Status</th><th>Client</th><th>Email</th><th>Actions</th></tr></thead>
          <tbody>
            {slots.map(s => (
              <tr key={s._id}>
                <td>{s.startTime} - {s.endTime}</td>
                <td style={{ color: getStatusColor(s.status), fontWeight: 'bold' }}>{s.status}</td>
                <td>{s.clientName || '-'}</td>
                <td>{s.clientEmail || '-'}</td>
                <td className="admin-actions">
                  <button className="admin-btn admin-btn-edit" onClick={() => handleToggle(s)}>
                    {s.status === 'confirmed' ? 'Mark Available' : 'Confirm'}
                  </button>
                  <button className="admin-btn admin-btn-delete" onClick={() => handleDelete(s._id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
            {slots.length === 0 && <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--gray-400)' }}>No slots for this date</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState('all');

  const loadMessages = useCallback(() => {
    const params = filter !== 'all' ? { status: filter } : {};
    getMessages(params).then(res => setMessages(res.data.messages)).catch(() => {});
  }, [filter]);

  useEffect(() => { loadMessages(); }, [loadMessages]);

  // Real-time message updates
  const handleMessageUpdate = useCallback((type, data) => {
    loadMessages();
  }, [loadMessages]);

  useMessagesSocket(handleMessageUpdate);

  const handleStatusChange = async (id, status) => {
    await updateMessage(id, { status });
    loadMessages();
  };

  const handleReply = async (id) => {
    if (!replyText.trim()) return;
    await updateMessage(id, { reply: replyText, status: 'replied' });
    setReplyText('');
    setSelectedMessage(null);
    loadMessages();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this message?')) {
      await deleteMessage(id);
      loadMessages();
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Messages</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{
          padding: '10px',
          background: 'rgba(11, 61, 59, 0.5)',
          border: '1px solid rgba(212, 175, 55, 0.2)',
          borderRadius: '4px',
          color: 'white'
        }}>
          <option value="all">All Messages</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="admin-card">
          <h2>Message List</h2>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {messages.map(msg => (
              <div key={msg._id} onClick={() => setSelectedMessage(msg)} style={{
                padding: '15px',
                background: selectedMessage?._id === msg._id ? 'rgba(212, 175, 55, 0.1)' : 'rgba(11, 61, 59, 0.3)',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '8px',
                marginBottom: '10px',
                cursor: 'pointer',
                borderLeft: msg.status === 'unread' ? '3px solid #D4AF37' : '3px solid transparent'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <strong style={{ color: 'var(--white)' }}>{msg.name}</strong>
                  <span style={{ color: 'var(--gray-500)', fontSize: '0.8rem' }}>
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>{msg.subject}</div>
                <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                  <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', background: msg.status === 'unread' ? 'rgba(212, 175, 55, 0.2)' : 'rgba(108, 117, 125, 0.2)', color: msg.status === 'unread' ? '#D4AF37' : 'var(--gray-400)' }}>
                    {msg.status}
                  </span>
                </div>
              </div>
            ))}
            {messages.length === 0 && <p style={{ color: 'var(--gray-400)', textAlign: 'center' }}>No messages</p>}
          </div>
        </div>

        <div className="admin-card">
          <h2>Message Details</h2>
          {selectedMessage ? (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <strong style={{ color: '#D4AF37' }}>From:</strong>
                <p style={{ color: 'var(--gray-300)' }}>{selectedMessage.name} ({selectedMessage.email})</p>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <strong style={{ color: '#D4AF37' }}>Subject:</strong>
                <p style={{ color: 'var(--gray-300)' }}>{selectedMessage.subject}</p>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <strong style={{ color: '#D4AF37' }}>Message:</strong>
                <p style={{ color: 'var(--gray-300)', whiteSpace: 'pre-wrap' }}>{selectedMessage.message}</p>
              </div>
              {selectedMessage.reply && (
                <div style={{ marginBottom: '20px', padding: '15px', background: 'rgba(40, 167, 69, 0.1)', borderRadius: '8px' }}>
                  <strong style={{ color: '#28a745' }}>Reply:</strong>
                  <p style={{ color: 'var(--gray-300)' }}>{selectedMessage.reply}</p>
                </div>
              )}
              <div style={{ marginBottom: '20px' }}>
                <strong style={{ color: '#D4AF37' }}>Status:</strong>
                <select value={selectedMessage.status} onChange={(e) => handleStatusChange(selectedMessage._id, e.target.value)} style={{
                  marginLeft: '10px',
                  padding: '5px 10px',
                  background: 'rgba(11, 61, 59, 0.5)',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  borderRadius: '4px',
                  color: 'white'
                }}>
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="form-group">
                <label>Reply</label>
                <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Type your reply..." />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn btn-primary" onClick={() => handleReply(selectedMessage._id)}>Send Reply</button>
                <button className="btn btn-secondary" onClick={() => handleDelete(selectedMessage._id)}>Delete</button>
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--gray-400)', textAlign: 'center' }}>Select a message to view details</p>
          )}
        </div>
      </div>
    </div>
  );
}

function AdminContact() {
  const [contact, setContact] = useState({
    whatsapp: '', instagram: '', email: '', address: '', workingHours: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getContact().then(res => setContact(res.data)).catch(() => {});
  }, []);

  const handleSave = async () => {
    await updateContact(contact);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Contact Settings</h1>
      </div>
      {saved && <div style={{ padding: '15px', background: 'rgba(40, 167, 69, 0.2)', border: '1px solid #28a745', borderRadius: '8px', color: '#28a745', marginBottom: '20px' }}>Changes saved successfully!</div>}
      <div className="admin-card">
        <div className="form-group">
          <label>WhatsApp Number</label>
          <input value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} placeholder="+91 98765 43210" />
        </div>
        <div className="form-group">
          <label>Instagram Handle</label>
          <input value={contact.instagram} onChange={(e) => setContact({ ...contact, instagram: e.target.value })} placeholder="@piksora" />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="hello@piksora.com" />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input value={contact.address} onChange={(e) => setContact({ ...contact, address: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Working Hours</label>
          <input value={contact.workingHours} onChange={(e) => setContact({ ...contact, workingHours: e.target.value })} placeholder="Mon - Fri: 9AM - 6PM" />
        </div>
        <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
}

function AdminWhyUs() {
  const [content, setContent] = useState({
    title: 'Why Choose PIKSORA?',
    subtitle: "We don't just build brands — we build legacies.",
    features: [],
    stats: []
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getWhyChooseUs().then(res => setContent(res.data)).catch(() => {});
  }, []);

  const handleSave = async () => {
    await updateWhyChooseUs(content);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const addFeature = () => {
    setContent({
      ...content,
      features: [...content.features, { title: '', description: '', icon: 'check', order: content.features.length }]
    });
  };

  const updateFeature = (idx, field, value) => {
    const features = [...content.features];
    features[idx][field] = value;
    setContent({ ...content, features });
  };

  const removeFeature = (idx) => {
    setContent({ ...content, features: content.features.filter((_, i) => i !== idx) });
  };

  const addStat = () => {
    setContent({ ...content, stats: [...content.stats, { number: '', label: '', suffix: '' }] });
  };

  const updateStat = (idx, field, value) => {
    const stats = [...content.stats];
    stats[idx][field] = value;
    setContent({ ...content, stats });
  };

  const removeStat = (idx) => {
    setContent({ ...content, stats: content.stats.filter((_, i) => i !== idx) });
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Why Choose Us Section</h1>
      </div>
      {saved && <div style={{ padding: '15px', background: 'rgba(40, 167, 69, 0.2)', border: '1px solid #28a745', borderRadius: '8px', color: '#28a745', marginBottom: '20px' }}>Changes saved successfully!</div>}
      <div className="admin-card">
        <div className="form-group">
          <label>Title</label>
          <input value={content.title} onChange={(e) => setContent({ ...content, title: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Subtitle</label>
          <input value={content.subtitle} onChange={(e) => setContent({ ...content, subtitle: e.target.value })} />
        </div>
      </div>
      <div className="admin-card">
        <h2>Features</h2>
        {content.features && content.features.map((f, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: '10px', marginBottom: '15px' }}>
            <input value={f.title} onChange={(e) => updateFeature(idx, 'title', e.target.value)} placeholder="Title" />
            <input value={f.description} onChange={(e) => updateFeature(idx, 'description', e.target.value)} placeholder="Description" />
            <button className="admin-btn admin-btn-delete" onClick={() => removeFeature(idx)}><FaTrash /></button>
          </div>
        ))}
        <button className="btn btn-secondary" onClick={addFeature}><FaPlus style={{ marginRight: '8px' }} />Add Feature</button>
      </div>
      <div className="admin-card">
        <h2>Statistics</h2>
        {content.stats && content.stats.map((s, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '10px', marginBottom: '15px' }}>
            <input value={s.number} onChange={(e) => updateStat(idx, 'number', e.target.value)} placeholder="Number (500+)" />
            <input value={s.label} onChange={(e) => updateStat(idx, 'label', e.target.value)} placeholder="Label (Projects)" />
            <input value={s.suffix} onChange={(e) => updateStat(idx, 'suffix', e.target.value)} placeholder="Suffix" />
            <button className="admin-btn admin-btn-delete" onClick={() => removeStat(idx)}><FaTrash /></button>
          </div>
        ))}
        <button className="btn btn-secondary" onClick={addStat}><FaPlus style={{ marginRight: '8px' }} />Add Stat</button>
      </div>
      <button className="btn btn-primary" onClick={handleSave}>Save All Changes</button>
    </div>
  );
}

function AdminImages() {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => { loadImages(); }, []);

  const loadImages = async () => {
    try {
      const res = await getPortfolio();
      const allImages = [];
      res.data.forEach(item => {
        if (item.image) allImages.push({ url: item.image, title: item.title, type: 'portfolio', id: item._id });
        if (item.images) item.images.forEach(img => allImages.push({ url: img, title: item.title, type: 'portfolio', id: item._id }));
      });
      setImages(allImages);
    } catch (err) {
      setImages([]);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setMessage({ type: '', text: '' });

    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await API.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: `Image uploaded: ${res.data.imageUrl}` });
      loadImages();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ color: '#D4AF37' }}>Image Manager</h1>
      </div>
      <div className="admin-card">
        <h2>Upload New Image</h2>
        {message.text && (
          <div style={{
            padding: '12px', borderRadius: '8px', marginBottom: '15px',
            background: message.type === 'success' ? 'rgba(40, 167, 69, 0.2)' : 'rgba(220, 53, 69, 0.2)',
            border: `1px solid ${message.type === 'success' ? '#28a745' : '#dc3545'}`,
            color: message.type === 'success' ? '#28a745' : '#dc3545'
          }}>{message.text}</div>
        )}
        <div className="form-group">
          <label>Select Image</label>
          <input type="file" accept="image/*" onChange={handleUpload} disabled={uploading} style={{ color: 'var(--gray-300)' }} />
        </div>
        {uploading && <p style={{ color: '#D4AF37' }}>Uploading...</p>}
      </div>
      <div className="admin-card">
        <h2>Uploaded Images ({images.length})</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {images.map((img, idx) => (
            <div key={idx} style={{
              background: 'rgba(11, 61, 59, 0.3)',
              border: '1px solid rgba(212, 175, 55, 0.1)',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              <img
                src={img.url.startsWith('http') ? img.url : `${API_BASE}${img.url}`}
                alt={img.title}
                style={{ width: '100%', height: '150px', objectFit: 'cover' }}
              />
              <div style={{ padding: '10px' }}>
                <p style={{ color: 'var(--gray-300)', fontSize: '0.85rem', marginBottom: '5px' }}>{img.title}</p>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.75rem', wordBreak: 'break-all' }}>{img.url}</p>
                <button
                  className="admin-btn admin-btn-edit"
                  style={{ marginTop: '8px', fontSize: '0.75rem' }}
                  onClick={() => {
                    navigator.clipboard.writeText(img.url.startsWith('http') ? img.url : `${API_BASE}${img.url}`);
                    setMessage({ type: 'success', text: 'Image URL copied to clipboard!' });
                  }}
                >Copy URL</button>
              </div>
            </div>
          ))}
          {images.length === 0 && <p style={{ color: 'var(--gray-400)' }}>No images uploaded yet. Upload images via Portfolio or use the upload form above.</p>}
        </div>
      </div>
    </div>
  );
}

export default Admin;