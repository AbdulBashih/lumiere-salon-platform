import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import PageShell from '../components/PageShell.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useBookings } from '../context/BookingContext.jsx';

const today = '2026-06-08';

export default function Booking() {
  const { services, workingHours, isSlotOccupied, createBooking } = useBookings();
  const [form, setForm] = useState({
    date: today,
    time: '',
    serviceId: services[0]?.id ?? '',
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState('');

  const selectedService = useMemo(() => services.find((service) => service.id === form.serviceId), [services, form.serviceId]);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    setError('');

    if (!form.time) {
      setError('Please select an available time slot.');
      return;
    }

    const result = createBooking({
      date: form.date,
      time: form.time,
      serviceId: form.serviceId,
      customer: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        notes: form.notes
      }
    });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setConfirmation(result.booking);
    setForm((current) => ({ ...current, time: '', name: '', email: '', phone: '', notes: '' }));
  };

  return (
    <PageShell className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Reservations" title="Choose your service, date, and exact slot" text="Occupied appointments are shown clearly, and pending or approved bookings cannot be selected twice." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={submit} className="rounded-[2.5rem] bg-white p-6 shadow-luxury sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-bold text-clay">Date</span>
                <input name="date" type="date" value={form.date} onChange={update} required className="mt-2 w-full rounded-2xl border border-gold/25 bg-pearl px-4 py-3 outline-none focus:border-gold" />
              </label>
              <label className="block">
                <span className="text-sm font-bold text-clay">Service</span>
                <select name="serviceId" value={form.serviceId} onChange={update} className="mt-2 w-full rounded-2xl border border-gold/25 bg-pearl px-4 py-3 outline-none focus:border-gold">
                  {services.map((service) => <option key={service.id} value={service.id}>{service.name} · ${service.price}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-7">
              <p className="text-sm font-bold text-clay">Available and occupied slots</p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {workingHours.slots.map((slot) => {
                  const occupied = isSlotOccupied(form.date, slot);
                  const selected = form.time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={occupied}
                      onClick={() => setForm((current) => ({ ...current, time: slot }))}
                      className={`rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                        occupied
                          ? 'cursor-not-allowed border-rose/25 bg-rose/10 text-rose line-through'
                          : selected
                            ? 'border-gold bg-obsidian text-gold shadow-glow'
                            : 'border-gold/25 bg-pearl text-espresso hover:border-gold'
                      }`}
                    >
                      {slot} <span className="block text-[0.65rem] uppercase tracking-[0.2em]">{occupied ? 'Occupied' : 'Available'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <label>
                <span className="text-sm font-bold text-clay">Name</span>
                <input name="name" value={form.name} onChange={update} required className="mt-2 w-full rounded-2xl border border-gold/25 bg-pearl px-4 py-3 outline-none focus:border-gold" />
              </label>
              <label>
                <span className="text-sm font-bold text-clay">Email</span>
                <input name="email" type="email" value={form.email} onChange={update} required className="mt-2 w-full rounded-2xl border border-gold/25 bg-pearl px-4 py-3 outline-none focus:border-gold" />
              </label>
              <label>
                <span className="text-sm font-bold text-clay">Phone</span>
                <input name="phone" value={form.phone} onChange={update} required className="mt-2 w-full rounded-2xl border border-gold/25 bg-pearl px-4 py-3 outline-none focus:border-gold" />
              </label>
              <label>
                <span className="text-sm font-bold text-clay">Notes</span>
                <input name="notes" value={form.notes} onChange={update} className="mt-2 w-full rounded-2xl border border-gold/25 bg-pearl px-4 py-3 outline-none focus:border-gold" />
              </label>
            </div>

            {error && <p className="mt-5 rounded-2xl bg-rose/10 px-4 py-3 text-sm font-bold text-rose">{error}</p>}
            <button className="mt-7 w-full rounded-full bg-gold-gradient px-7 py-4 text-sm font-extrabold uppercase tracking-[0.22em] text-obsidian shadow-glow transition hover:scale-[1.01]">Confirm Booking</button>
          </form>

          <aside className="space-y-6">
            <div className="rounded-[2.5rem] bg-obsidian p-8 text-pearl shadow-luxury">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Selected ritual</p>
              <h3 className="mt-3 font-display text-3xl font-bold">{selectedService?.name}</h3>
              <p className="mt-3 text-champagne/70">{selectedService?.description}</p>
              <div className="mt-6 flex justify-between border-t border-white/10 pt-5">
                <span>{selectedService?.duration}</span>
                <span className="font-display text-3xl font-bold text-gold">${selectedService?.price}</span>
              </div>
            </div>
            {confirmation && (
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2.5rem] bg-gold-gradient p-8 text-obsidian shadow-luxury">
                <p className="text-sm font-extrabold uppercase tracking-[0.25em]">Booking confirmation</p>
                <h3 className="mt-3 font-display text-3xl font-bold">{confirmation.id}</h3>
                <p className="mt-3 font-semibold">{confirmation.serviceName} on {confirmation.date} at {confirmation.time}</p>
                <p className="mt-2 text-sm">Status: {confirmation.status}. The salon owner can approve it from the dashboard.</p>
              </motion.div>
            )}
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
