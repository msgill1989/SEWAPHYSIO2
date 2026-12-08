import { createContext, useContext, useState, type ReactNode } from 'react';

interface BookingOptions {
  department?: string;
  notes?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  department: string;
  notes: string;
  openBooking: (options?: BookingOptions) => void;
  closeBooking: () => void;
  setBookingContext: (options: BookingOptions) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [department, setDepartment] = useState('Physiotherapy');
  const [notes, setNotes] = useState('');

  const openBooking = (options?: BookingOptions) => {
    if (options?.department) setDepartment(options.department);
    if (options?.notes !== undefined) setNotes(options.notes);

    const inlineForm = document.getElementById('appointment-request');
    if (inlineForm) {
      inlineForm.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setIsOpen(true);
  };

  const closeBooking = () => setIsOpen(false);

  const setBookingContext = (options: BookingOptions) => {
    if (options.department) setDepartment(options.department);
    if (options.notes !== undefined) setNotes(options.notes);
  };

  return (
    <BookingContext.Provider
      value={{ isOpen, department, notes, openBooking, closeBooking, setBookingContext }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return ctx;
}
