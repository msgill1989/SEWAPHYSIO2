import { useEffect, useId, useState } from 'react';
import { AlertCircle, CalendarCheck, Loader2, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES } from '../data/services';

interface AppointmentFormProps {
  defaultDepartment?: string;
  defaultNotes?: string;
  compact?: boolean;
  onSubmitted?: () => void;
}

const TIME_WINDOWS = [
  '9:00 AM – 10:00 AM (Mon–Fri)',
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 1:00 PM',
  '1:00 PM – 2:00 PM',
  '2:00 PM – 3:00 PM',
  '3:00 PM – 4:00 PM',
  '4:00 PM – 5:00 PM',
  '5:00 PM – 6:00 PM (Mon–Fri)',
  '6:00 PM – 7:00 PM (Mon–Fri)',
  '7:00 PM – 8:00 PM (Mon–Fri)',
];

export function AppointmentForm({
  defaultDepartment = 'Physiotherapy',
  defaultNotes = '',
  compact = false,
  onSubmitted,
}: AppointmentFormProps) {
  const idPrefix = useId();
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(defaultDepartment);
  const [preferredGender, setPreferredGender] = useState('No Preference');
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [preferredTime, setPreferredTime] = useState(TIME_WINDOWS[1]);
  const [notes, setNotes] = useState(defaultNotes);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    message: string;
    department: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  useEffect(() => {
    if (defaultDepartment) {
      setDepartment(defaultDepartment);
    }
  }, [defaultDepartment]);

  useEffect(() => {
    setNotes(defaultNotes);
  }, [defaultNotes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (name.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          department,
          preferredGender,
          preferredDate,
          preferredTime,
          notes: notes.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit your request right now.');
      }

      setConfirmation({
        referenceCode: data.referenceCode,
        message: data.message,
        department,
        preferredDate,
        preferredTime,
      });
      onSubmitted?.();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to send your request right now. Please call 587-707-4466.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="rounded-2xl bg-white border border-[#167C80]/30 p-7 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#E8F4F1] text-[#167C80] flex items-center justify-center shrink-0">
            <CalendarCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#167C80]">
              Request Reference &middot;{' '}
              <span className="tabular-nums">{confirmation.referenceCode}</span>
            </p>
            <h3 className="font-display text-2xl font-bold text-[#123F46]">
              Appointment Request Received
            </h3>
            <p className="text-sm sm:text-base text-[#263238]/85 leading-relaxed">
              {confirmation.message}
            </p>
            <div className="pt-2 text-sm text-[#123F46] space-y-1 bg-[#FAFCFB] border border-[#123F46]/10 rounded-xl p-4">
              <p>
                <span className="font-semibold">Department:</span> {confirmation.department}
              </p>
              <p>
                <span className="font-semibold">Preferred Date &amp; Window:</span>{' '}
                <span className="tabular-nums">
                  {confirmation.preferredDate} ({confirmation.preferredTime})
                </span>
              </p>
            </div>
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setNotes('');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#E8F4F1] text-[#123F46] text-sm font-semibold hover:bg-[#167C80] hover:text-white transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#167C80] hover:text-[#123F46]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Questions? Call {CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        compact
          ? 'space-y-4'
          : 'rounded-2xl bg-white border border-[#123F46]/12 p-6 sm:p-8 shadow-sm space-y-5'
      }
    >
      {!compact && (
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#123F46]">
            Request an Appointment
          </h3>
          <p className="mt-1.5 text-sm text-[#263238]/75 leading-relaxed">
            Choose your preferred service and time window. This sends a request—our reception coordinator will contact you to confirm your scheduled appointment.
          </p>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium">{errorMessage}</p>
            <p className="text-xs text-red-800 mt-0.5">
              You can also call our reception desk directly at{' '}
              <a href={CLINIC_INFO.phoneHref} className="underline font-semibold">
                {CLINIC_INFO.phone}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idPrefix}-name`} className="block text-sm font-medium text-[#123F46] mb-1.5">
            Full Name <span className="text-[#167C80]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-medium text-[#123F46] mb-1.5">
            Phone Number <span className="text-[#167C80]">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="587-555-0199"
            className="w-full h-11 px-3.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="block text-sm font-medium text-[#123F46] mb-1.5">
            Email Address <span className="text-[#167C80]">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-department`} className="block text-sm font-medium text-[#123F46] mb-1.5">
            Service / Department <span className="text-[#167C80]">*</span>
          </label>
          <select
            id={`${idPrefix}-department`}
            name="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
          >
            {CLINIC_SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.departmentValue}>
                {svc.departmentValue}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-date`} className="block text-sm font-medium text-[#123F46] mb-1.5">
            Preferred Date <span className="text-[#167C80]">*</span>
          </label>
          <input
            id={`${idPrefix}-date`}
            name="preferredDate"
            type="date"
            min={todayStr}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] tabular-nums focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-time`} className="block text-sm font-medium text-[#123F46] mb-1.5">
            Preferred Time Window <span className="text-[#167C80]">*</span>
          </label>
          <select
            id={`${idPrefix}-time`}
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] tabular-nums focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
          >
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-[#123F46] mb-2">
          Practitioner Preference
        </span>
        <div className="flex flex-wrap gap-2.5">
          {['No Preference', 'Female', 'Male'].map((opt) => (
            <label
              key={opt}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                preferredGender === opt
                  ? 'border-[#167C80] bg-[#E8F4F1] text-[#123F46] font-semibold'
                  : 'border-[#123F46]/15 bg-[#FAFCFB] text-[#263238] hover:border-[#167C80]/40'
              }`}
            >
              <input
                type="radio"
                name="preferredGender"
                value={opt}
                checked={preferredGender === opt}
                onChange={(e) => setPreferredGender(e.target.value)}
                className="accent-[#167C80]"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-notes`} className="block text-sm font-medium text-[#123F46] mb-1.5">
          Brief Reason or Practitioner Request (Optional)
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          name="notes"
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional: e.g., shoulder discomfort, MVA assessment, WCB claim, or preferred practitioner"
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#123F46]/20 bg-[#FAFCFB] text-base sm:text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:border-[#167C80] focus:ring-2 focus:ring-[#167C80]/20"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#167C80] text-white text-sm sm:text-base font-semibold hover:bg-[#123F46] disabled:opacity-60 transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          <span>{submitting ? 'Sending Request...' : 'Request an Appointment'}</span>
        </button>

        <p className="text-xs text-[#263238]/65">
          Please avoid sharing sensitive health numbers or medical files here.
        </p>
      </div>
    </form>
  );
}
