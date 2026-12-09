import { useState } from 'react';
import { HOTEL, ROOMS, whatsappLink } from '../config/site';
import { WhatsAppIcon } from './Icons';

const today = () => new Date().toISOString().slice(0, 10);

function prettyDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * The hotel takes bookings by phone and WhatsApp, so this form does not send
 * anything to a server. It writes the enquiry as a WhatsApp message and opens
 * the chat; the guest presses send.
 */
export default function EnquiryForm() {
  const [form, setForm] = useState({ name: '', checkIn: '', checkOut: '', guests: '2', room: '' });
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (form.checkOut <= form.checkIn) {
      setError('Check-out must be after check-in. Pick a later check-out date.');
      return;
    }
    setError('');
    const lines = [
      `Hello ${HOTEL.name}, I would like to check availability.`,
      `Name: ${form.name}`,
      `Check-in: ${prettyDate(form.checkIn)}`,
      `Check-out: ${prettyDate(form.checkOut)}`,
      `Guests: ${form.guests}`,
      form.room ? `Room: ${form.room}` : null,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    <form className="enquiry" onSubmit={submit}>
      <label>
        Your name
        <input type="text" name="name" value={form.name} onChange={set('name')} autoComplete="name" required />
      </label>
      <div className="field-pair">
        <label>
          Check-in
          <input type="date" name="checkIn" value={form.checkIn} min={today()} onChange={set('checkIn')} required />
        </label>
        <label>
          Check-out
          <input type="date" name="checkOut" value={form.checkOut} min={form.checkIn || today()} onChange={set('checkOut')} required />
        </label>
      </div>
      <div className="field-pair">
        <label>
          Guests
          <select name="guests" value={form.guests} onChange={set('guests')}>
            {['1', '2', '3', '4', '5', '6 or more'].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Room
          <select name="room" value={form.room} onChange={set('room')}>
            <option value="">Any room</option>
            {ROOMS.map((r) => (
              <option key={r.id}>{r.name}</option>
            ))}
          </select>
        </label>
      </div>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn btn-maroon">
        <WhatsAppIcon />
        Send enquiry on WhatsApp
      </button>
      <p className="form-note">
        This opens WhatsApp with your details filled in. We reply with availability and the rate.
      </p>
    </form>
  );
}
