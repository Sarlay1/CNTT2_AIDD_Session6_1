import {createRoot} from 'react-dom/client';
import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import './styles.css';

const params = new URLSearchParams(location.search);
const page = params.get('page') || 'book';
const initialDate = params.get('date') || '2026-12-14';

function formatDate(value) {
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
}

function Navigation() {
  return (
    <nav aria-label="Điều hướng chính">
      <a className={page === 'book' ? 'active' : ''} href="?page=book">Đặt phòng</a>
      <a className={page === 'rooms' ? 'active' : ''} href="?page=rooms">Phòng họp</a>
      <a className={page === 'mine' ? 'active' : ''} href="?page=mine">Lịch của tôi</a>
    </nav>
  );
}

function DateControl({value, onChange}) {
  return (
    <label className="date-control">
      <span>Ngày: {formatDate(value)}</span>
      <input aria-label="Chọn ngày" type="date" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([fetch('/api/rooms'), fetch('/api/bookings')])
      .then(async ([roomResponse, bookingResponse]) => {
        if (!roomResponse.ok || !bookingResponse.ok) throw new Error('Không tải được dữ liệu phòng.');
        setRooms(await roomResponse.json());
        setBookings(await bookingResponse.json());
      })
      .catch((reason) => setError(reason.message));
  }, []);

  return (
    <section className="content">
      <h1>Phòng họp</h1>
      <DateControl value={selectedDate} onChange={setSelectedDate} />
      {error && <p className="notice error" role="alert">{error}</p>}
      <div className="card-grid">
        {rooms.map((room) => {
          const reserved = bookings.filter((booking) => booking.room_id === room.id && booking.date === selectedDate && booking.status === 'booked');
          return (
            <article className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              <p>{reserved.length
                ? reserved.map((booking) => `${booking.start_time}–${booking.end_time} đã đặt`).join(', ')
                : 'Còn trống cả ngày'}</p>
              <a className="button primary" href={`?page=book&roomId=${room.id}&date=${selectedDate}`}>Đặt phòng này</a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [cancelTarget, setCancelTarget] = useState(null);

  const loadBookings = () => fetch('/api/bookings?owner=Nam')
    .then(async (response) => {
      if (!response.ok) throw new Error('Không tải được lịch đã đặt.');
      setBookings(await response.json());
    })
    .catch((reason) => setError(reason.message));

  useEffect(() => { loadBookings(); }, []);

  const cancel = async () => {
    if (!cancelTarget) return;
    setError('');
    try {
      const response = await fetch(`/api/bookings/${cancelTarget.id}/cancel`, {method: 'POST'});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Không hủy được lịch.');
      setMessage('Lịch đã được hủy.');
      setCancelTarget(null);
      await loadBookings();
    } catch (reason) {
      setError(reason.message);
    }
  };

  return (
    <section className="content">
      <h1>Lịch của tôi</h1>
      {message && <p className="notice success" role="status">{message}</p>}
      {error && <p className="notice error" role="alert">{error}</p>}
      <div className="card-grid">
        {bookings.map((booking) => (
          <article className="card" key={booking.id}>
            <h2>{booking.title}</h2>
            <p>{booking.room_name}</p>
            <p>{formatDate(booking.date)} · {booking.start_time}–{booking.end_time}</p>
            <span className={`status ${booking.status === 'cancelled' ? 'cancelled' : 'booked'}`}>
              {booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}
            </span>
            {booking.status === 'booked' && (
              <button className="button outline" type="button" onClick={() => setCancelTarget(booking)}>Hủy lịch</button>
            )}
          </article>
        ))}
        {!bookings.length && <p>Chưa có lịch đặt.</p>}
      </div>
      {cancelTarget && (
        <div className="dialog-backdrop">
          <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="cancel-title">
            <h2 id="cancel-title">Hủy lịch này?</h2>
            <p>{cancelTarget.title} · {formatDate(cancelTarget.date)}</p>
            <div className="dialog-actions">
              <button className="button secondary" type="button" onClick={() => setCancelTarget(null)}>Quay lại</button>
              <button className="button primary" type="button" onClick={cancel}>Xác nhận hủy</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="?page=book">Đặt phòng họp</a>
        <Navigation />
      </header>
      {page === 'rooms' ? <Rooms /> : page === 'mine' ? <MyBookings /> : (
        <section className="content form-content">
          <h1>Đặt phòng</h1>
          <BookingForm
            initialRoom={params.get('roomId') || '1'}
            initialDate={initialDate}
          />
        </section>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
