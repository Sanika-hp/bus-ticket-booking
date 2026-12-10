export const buses = [
  {
    id: 'coastal-express',
    name: 'Coastal Express',
    source: 'Mumbai',
    destination: 'Pune',
    departure: '08:00',
    arrival: '11:30',
    price: 450,
  },
  {
    id: 'deccan-traveller',
    name: 'Deccan Traveller',
    source: 'Mumbai',
    destination: 'Pune',
    departure: '10:15',
    arrival: '13:45',
    price: 520,
  },
  {
    id: 'cityline-comfort',
    name: 'Cityline Comfort',
    source: 'Pune',
    destination: 'Nashik',
    departure: '09:00',
    arrival: '12:30',
    price: 390,
  },
  {
    id: 'western-star',
    name: 'Western Star',
    source: 'Pune',
    destination: 'Nashik',
    departure: '15:30',
    arrival: '19:00',
    price: 420,
  },
  {
  id: 'konkan-queen',
    name: 'Konkan Queen',
    source: 'Mumbai',
    destination: 'Goa',
    departure: '21:00',
    arrival: '07:30',
    price: 850,
  },
  {
    id: 'sahyadri-express',
    name: 'Sahyadri Express',
    source: 'Mumbai',
    destination: 'Nashik',
    departure: '07:30',
    arrival: '11:15',
    price: 410,
  },
];

export function getTodayDate() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

export function formatDate(date) {
  if (!date) return '';
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}
