export interface BusinessHoursRow {
  days: string;
  hours: string;
}

export const CLINIC_INFO = {
  brandShort: 'Cityscape Sewa',
  name: 'Cityscape Sewa Physiotherapy, Massage & Chiropractor Clinic',
  shortTagline: 'Service from the heart in Northeast Calgary.',
  sewaMeaning:
    'The word SEWA is a common ancient Indian name meaning "Service" from the heart—guiding how our team welcomes and cares for every patient.',
  address: {
    unit: '#108, 3880 104 Avenue NE',
    city: 'Calgary',
    province: 'Alberta',
    postalCode: 'T3N 0T1',
    country: 'Canada',
    full: '#108, 3880 104 Avenue NE, Calgary, Alberta, T3N 0T1, Canada',
  },
  phone: '587-707-4466',
  phoneHref: 'tel:+15877074466',
  email: 'cityscapephysiotherapy@gmail.com',
  emailHref: 'mailto:cityscapephysiotherapy@gmail.com',
  facebookUrl: 'https://www.facebook.com/SEWACITYSCAPE/',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d10011.577994293651!2d-113.9782021!3d51.1472966!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xa94bce4a27e07c8!2sCalgary+Northeast+SEWA+Physiotherapy+Chiropractor+and+Massage+Clinic!5e0!3m2!1sen!2sin!4v1541526384855',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calgary+Northeast+SEWA+Physiotherapy+Chiropractor+and+Massage+Clinic+%23108+3880+104+Ave+NE+Calgary+AB+T3N+0T1',
  hours: [
    { days: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
    { days: 'Saturday – Sunday', hours: '10:00 AM – 5:00 PM' },
  ] as BusinessHoursRow[],
  communitiesServed: [
    'Cityscape',
    'Skyview Ranch',
    'Redstone',
    'Savanna',
    'Saddleridge',
    'Martindale',
    'Taradale',
  ],
  verificationNote:
    'Clinic hours and practitioner schedules are maintained from published clinic records; please call 587-707-4466 to confirm holiday hours or current practitioner availability.',
} as const;
