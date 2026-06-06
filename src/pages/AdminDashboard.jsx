import { useState } from 'react';
import { CalendarDays, Check, Clock, DollarSign, X } from 'lucide-react';
import PageShell from '../components/PageShell.jsx';
import { useBookings } from '../context/BookingContext.jsx';

const statusStyles = {
  Pending: 'bg-gold/15 text-gold',
  Approved: 'bg-emerald-500/15 text-emerald-700',
  Rejected: 'bg-rose/15 text-rose',
  Cancelled: 'bg-zinc-500/15 text-zinc-600'
};

export default function AdminDashboard() {
  const { bookings, services, workingHours, setWorkingHours, updateBookingStatus, updateService, metrics } = useBookings();
  const [slotDraft, setSlotDraft] = useState(workingHours.slots.join(', '));

  const saveSlots = () => {
    const slots = slotDraft.split(',').map((slot) => slot.trim()).filter(Boolean);
    setWorkingHours({ ...workingHours, slots });
  };

  return (
    <PageShell className="bg-[#f7efe4] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-clay">Owner dashboard</p>
            <h1 className="mt-3 font-display text-5xl font-bold text-obsidian">Manage bookings, services, and salon hours.</h1>
          </div>
          <div className="rounded-full bg-obsidian px-5 py-3 text-sm font-bold text-gold shadow-glow">Live salon overview</div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          <Metric icon={<CalendarDays />} label="Daily" value={metrics.daily} />
          <Metric icon={<CalendarDays />} label="Weekly" value={metrics.weekly} />
          <Metric icon={<CalendarDays />} label="Monthly" value={metrics.monthly} />
          <Metric icon={<Clock />} label="Pending" value={metrics.pending} />
          <Metric icon={<DollarSign />} label="Projected" value={`$${metrics.revenue}`} />
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
          <section className="rounded-[2.5rem] bg-white p-5 shadow-luxury sm:p-7">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-clay">Appointments</p>
                <h2 className="font-display text-3xl font-bold">All bookings</h2>
              </div>
              <p className="text-sm text-espresso/60">{bookings.length} total records</p>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.2em] text-clay">
                  <tr>
                    <th className="py-3">Guest</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Slot</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="align-top">
                      <td className="py-4">
                        <p className="font-bold text-obsidian">{booking.customer.name}</p>
                        <p className="text-espresso/60">{booking.customer.email}</p>
                        <p className="text-espresso/60">{booking.customer.phone}</p>
                        {booking.customer.notes && <p className="mt-1 text-xs text-clay">Note: {booking.customer.notes}</p>}
                      </td>
                      <td className="font-semibold">{booking.serviceName}</td>
                      <td>{booking.date}</td>
                      <td>{booking.time}</td>
                      <td>
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[booking.status]}`}>{booking.status}</span>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-2">
                          <ActionButton label="Approve" icon={<Check size={14} />} onClick={() => updateBookingStatus(booking.id, 'Approved')} />
                          <ActionButton label="Reject" icon={<X size={14} />} onClick={() => updateBookingStatus(booking.id, 'Rejected')} />
                          <ActionButton label="Cancel" onClick={() => updateBookingStatus(booking.id, 'Cancelled')} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="space-y-8">
            <section className="rounded-[2.5rem] bg-obsidian p-7 text-pearl shadow-luxury">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Working hours</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <label>
                  <span className="text-xs text-champagne/70">Open</span>
                  <input value={workingHours.open} onChange={(event) => setWorkingHours({ ...workingHours, open: event.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-pearl outline-none" />
                </label>
                <label>
                  <span className="text-xs text-champagne/70">Close</span>
                  <input value={workingHours.close} onChange={(event) => setWorkingHours({ ...workingHours, close: event.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-pearl outline-none" />
                </label>
              </div>
              <label className="mt-5 block">
                <span className="text-xs text-champagne/70">Available slots, comma separated</span>
                <textarea value={slotDraft} onChange={(event) => setSlotDraft(event.target.value)} rows="3" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-pearl outline-none" />
              </label>
              <button onClick={saveSlots} className="mt-4 rounded-full bg-gold-gradient px-5 py-3 text-xs font-extrabold uppercase tracking-[0.2em] text-obsidian">Save slots</button>
            </section>

            <section className="rounded-[2.5rem] bg-white p-7 shadow-luxury">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-clay">Services</p>
              <div className="mt-5 space-y-4">
                {services.map((service) => (
                  <div key={service.id} className="rounded-2xl border border-gold/15 p-4">
                    <p className="font-bold">{service.name}</p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <input
                        value={service.duration}
                        onChange={(event) => updateService(service.id, { duration: event.target.value })}
                        className="rounded-xl border border-gold/20 bg-pearl px-3 py-2 text-sm outline-none"
                      />
                      <input
                        type="number"
                        value={service.price}
                        onChange={(event) => updateService(service.id, { price: Number(event.target.value) })}
                        className="rounded-xl border border-gold/20 bg-pearl px-3 py-2 text-sm outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}

function Metric({ icon, label, value }) {
  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-luxury">
      <div className="flex items-center justify-between text-clay">
        <span className="text-xs font-bold uppercase tracking-[0.25em]">{label}</span>
        {icon}
      </div>
      <p className="mt-4 font-display text-4xl font-bold text-obsidian">{value}</p>
    </div>
  );
}

function ActionButton({ label, icon, onClick }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-1 rounded-full border border-gold/25 px-3 py-2 text-xs font-bold text-obsidian transition hover:bg-champagne">
      {icon}
      {label}
    </button>
  );
}
