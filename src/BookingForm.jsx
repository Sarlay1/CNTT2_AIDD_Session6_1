import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-14', startTime: '09:00', endTime: '10:00'};

function formatDate(value) {
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
}

export default function BookingForm({initialRoom = '1', initialDate = empty.date}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoom, date: initialDate});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/rooms')
      .then(async (response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng.');
        setRooms(await response.json());
      })
      .catch((reason) => setError(reason.message));
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Không đặt được phòng.');
      setMessage('Đặt phòng thành công.');
      setForm({...form, title: ''});
    } catch (reason) {
      setError(reason.message);
    }
  };

  return (
    <form className="booking-form" onSubmit={submit}>
      <label className="field">Phòng
        <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select>
      </label>
      <label className="field">Nội dung <input required {...field('title')} /></label>
      <label className="field">Ngày
        <span className="date-control form-date">
          <span>{formatDate(form.date)}</span>
          <input aria-label="Ngày" type="date" {...field('date')} />
        </span>
      </label>
      <div className="time-fields">
        <label className="field">Từ <input type="time" {...field('startTime')} /></label>
        <label className="field">Đến <input type="time" {...field('endTime')} /></label>
      </div>
      <button className="button primary">Đặt phòng</button>
      {message && <p className="notice success" role="status">{message}</p>}
      {error && <p className="notice error" role="alert">{error}</p>}
    </form>
  );
}
