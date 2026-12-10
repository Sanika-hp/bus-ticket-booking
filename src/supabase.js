import { createClient } from '@supabase/supabase-js';

let client;

export function getSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
    );
  }

  if (!client) {
    client = createClient(url, key);
  }

  return client;
}

export function getErrorMessage(error) {
  const message = error?.message || 'Something went wrong. Please try again.';
  if (message.includes('booked_seats_one_booking_per_seat')) {
    return 'One or more selected seats have just been booked. Return to seat selection and choose different seats.';
  }
  return message;
}
