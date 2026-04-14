import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Loader2 } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

const TIMES = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'];
const PARTY_SIZES = ['1', '2', '3', '4', '5', '6', '7', '8+'];

function FormField({ label, children, error }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] uppercase tracking-[0.28em] text-gold-500/70 font-sans">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 font-sans mt-1">{error}</p>}
    </div>
  );
}

const inputClass =
  'w-full bg-noir-900/80 border border-gold-500/15 text-cream font-sans text-sm px-4 py-3 rounded-none outline-none focus:border-gold-500/50 transition-colors duration-300 placeholder:text-cream/20';

export default function Reservation() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '', occasion: '', notes: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.date)         e.date  = 'Please select a date';
    if (!form.time)         e.time  = 'Please select a time';
    if (!form.guests)       e.guests = 'Please select party size';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');
    // Simulate async submission (replace with real EmailJS call)
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
  };

  // ─ Success screen ─
  if (status === 'success') {
    return (
      <section id="reserve" className="relative py-32 bg-noir-900">
        <div className="section-pad max-w-screen-xl mx-auto flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle size={36} className="text-gold-400" />
            </motion.div>
            <h2 className="font-serif text-4xl text-cream mb-4">Your Table Awaits</h2>
            <p className="text-cream/50 font-sans text-base leading-relaxed mb-8">
              We've received your reservation request. Our team will confirm your booking
              within 24 hours via email.
            </p>
            <Button variant="outline" onClick={() => setStatus('idle')}>
              Make Another Reservation
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reserve" className="relative py-32 bg-noir-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,160,23,0.04)_0%,transparent_70%)]" />

      <div className="section-pad max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* ── Left info ── */}
          <div>
            <SectionHeader
              eyebrow="Reservations"
              title={<>Reserve Your<br /><em className="not-italic text-gold-gradient">Evening</em></>}
              subtitle="Secure your seat at one of New York's most sought-after tables. We recommend booking at least two weeks in advance."
              className="mb-12"
            />

            <div className="space-y-6 text-sm font-sans">
              {[
                { label: 'Address', value: '12 Rue de la Paix, New York, NY 10001' },
                { label: 'Reservations', value: '+1 (212) 555-0190' },
                { label: 'Email', value: 'reservations@jondoe.com' },
                { label: 'Dress Code', value: 'Smart casual to formal attire' },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-6 items-start border-b border-gold-500/8 pb-5">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold-500/60 w-28 shrink-0 mt-0.5">{label}</span>
                  <span className="text-cream/60">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right form ── */}
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Full Name" error={errors.name}>
                <input name="name" value={form.name} onChange={handleChange} placeholder="John Smith" className={inputClass} />
              </FormField>
              <FormField label="Email Address" error={errors.email}>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" className={inputClass} />
              </FormField>
            </div>

            {/* Row 2: Phone */}
            <FormField label="Phone (optional)">
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={inputClass} />
            </FormField>

            {/* Row 3: Date + Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Preferred Date" error={errors.date}>
                <input
                  type="date"
                  name="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass + ' [color-scheme:dark]'}
                />
              </FormField>
              <FormField label="Preferred Time" error={errors.time}>
                <select name="time" value={form.time} onChange={handleChange} className={inputClass}>
                  <option value="">Select time</option>
                  {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </FormField>
            </div>

            {/* Row 4: Guests + Occasion */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Party Size" error={errors.guests}>
                <select name="guests" value={form.guests} onChange={handleChange} className={inputClass}>
                  <option value="">Guests</option>
                  {PARTY_SIZES.map((s) => <option key={s} value={s}>{s} {s === '1' ? 'guest' : 'guests'}</option>)}
                </select>
              </FormField>
              <FormField label="Occasion (optional)">
                <select name="occasion" value={form.occasion} onChange={handleChange} className={inputClass}>
                  <option value="">Select occasion</option>
                  {['Anniversary', 'Birthday', 'Business Dinner', 'Proposal', 'Date Night', 'Other'].map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </FormField>
            </div>

            {/* Notes */}
            <FormField label="Special Requests">
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Dietary requirements, seating preferences, allergies…"
                className={inputClass + ' resize-none'}
              />
            </FormField>

            {/* Submit */}
            <Button
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex items-center justify-center gap-3"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Confirming…
                </>
              ) : (
                'Request Reservation'
              )}
            </Button>

            <p className="text-[11px] text-cream/25 font-sans text-center">
              Your reservation is not confirmed until you receive a confirmation email from us.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
