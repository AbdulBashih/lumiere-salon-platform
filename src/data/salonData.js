export const services = [
  { id: 'signature-cut', name: 'Signature Couture Cut', price: 95, duration: '60 min', category: 'Cut', description: 'Face-framing precision cut with aromatherapy cleanse and movement styling.' },
  { id: 'balayage', name: 'Champagne Balayage', price: 220, duration: '3 hr', category: 'Color', description: 'Hand-painted dimensional color, gloss, bond treatment, and luminous finish.' },
  { id: 'keratin', name: 'Velvet Keratin Ritual', price: 180, duration: '2 hr', category: 'Treatment', description: 'Humidity-resistant smoothing treatment with silk protein infusion.' },
  { id: 'bridal', name: 'Bridal Atelier Styling', price: 260, duration: '2.5 hr', category: 'Styling', description: 'Luxury event styling with veil setting, extensions prep, and camera-ready hold.' },
  { id: 'scalp-spa', name: 'Botanical Scalp Spa', price: 120, duration: '75 min', category: 'Wellness', description: 'Detox massage, steam therapy, custom mask, and mineral rinse.' },
  { id: 'gloss', name: 'Mirror Gloss Refresh', price: 75, duration: '45 min', category: 'Color', description: 'Tone correction and high-shine gloss for freshly polished color.' }
];

export const stylists = [
  { name: 'Amara Vale', role: 'Creative Director', specialty: 'Color architecture', image: 'https://images.unsplash.com/photo-1589131244604-04d1045021a5?auto=format&fit=crop&w=900&q=80' },
  { name: 'Noor Sethi', role: 'Master Stylist', specialty: 'Couture cuts', image: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&w=900&q=80' },
  { name: 'Elena Mori', role: 'Texture Specialist', specialty: 'Keratin and curls', image: 'https://images.unsplash.com/photo-1595475207225-428b62bda831?auto=format&fit=crop&w=900&q=80' }
];

export const galleryItems = [
  { title: 'Golden brunette balayage', type: 'Before / After', height: 'h-96', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80' },
  { title: 'Editorial soft wave finish', type: 'Styling', height: 'h-72', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80' },
  { title: 'Gloss revival ritual', type: 'Treatment', height: 'h-[30rem]', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80' },
  { title: 'Bridal low chignon', type: 'Occasion', height: 'h-80', image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80' },
  { title: 'Copper transformation', type: 'Before / After', height: 'h-96', image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80' },
  { title: 'Luxury wash lounge', type: 'Salon', height: 'h-72', image: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80' }
];

export const testimonials = [
  { name: 'Maya R.', quote: 'The booking flow felt effortless, and the service was the most luxurious salon experience I have had.', rating: 5 },
  { name: 'Serena K.', quote: 'My balayage still looks luminous weeks later. The team understood exactly what I wanted.', rating: 5 },
  { name: 'Ava P.', quote: 'Every detail, from the consultation to the finish, felt elevated and deeply personal.', rating: 5 }
];

export const openingHours = [
  { day: 'Monday', hours: 'Closed' },
  { day: 'Tuesday - Friday', hours: '10:00 AM - 8:00 PM' },
  { day: 'Saturday', hours: '9:00 AM - 7:00 PM' },
  { day: 'Sunday', hours: '10:00 AM - 4:00 PM' }
];

export const defaultSlots = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];

export const initialBookings = [
  {
    id: 'BK-1001',
    date: '2026-06-08',
    time: '11:30',
    serviceId: 'balayage',
    serviceName: 'Champagne Balayage',
    customer: { name: 'Isabella Hart', email: 'isabella@example.com', phone: '+1 415 555 0187', notes: 'Prefers warm beige tones.' },
    status: 'Approved',
    createdAt: '2026-06-01'
  },
  {
    id: 'BK-1002',
    date: '2026-06-08',
    time: '16:00',
    serviceId: 'keratin',
    serviceName: 'Velvet Keratin Ritual',
    customer: { name: 'Olivia Stone', email: 'olivia@example.com', phone: '+1 212 555 0114', notes: 'First-time visitor.' },
    status: 'Pending',
    createdAt: '2026-06-02'
  }
];
