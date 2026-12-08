export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'Clinic Exterior' | 'Reception & Hallway' | 'Rehabilitation Gym' | 'Treatment Rooms';
  srcJpg: string;
  srcWebp: string;
  alt: string;
  aspectClass?: string;
}

export const CLINIC_GALLERY: GalleryPhoto[] = [
  {
    id: 'rehab-gym-tables',
    title: 'Main Physiotherapy & Rehabilitation Area',
    caption: 'Bright, spacious physiotherapy area with private treatment tables and rehabilitation equipment.',
    category: 'Rehabilitation Gym',
    srcJpg: '/images/gallery/p7.jpg',
    srcWebp: '/images/gallery/p7.webp',
    alt: 'Main physiotherapy treatment floor with adjustable treatment tables and exercise equipment at Cityscape Sewa',
    aspectClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'reception-sewa-wall',
    title: 'Welcome Desk & SEWA Feature Wall',
    caption: 'Warm reception welcoming patients in Cityscape, Northeast Calgary.',
    category: 'Reception & Hallway',
    srcJpg: '/images/clinic/about2.jpg',
    srcWebp: '/images/clinic/about2.webp',
    alt: 'SEWA stone accent wall and front reception desk inside Cityscape Sewa Clinic',
  },
  {
    id: 'private-massage-room',
    title: 'Private Massage & Relaxation Suite',
    caption: 'Quiet, softly lit treatment suite designed for massage therapy and restorative care.',
    category: 'Treatment Rooms',
    srcJpg: '/images/gallery/p1.jpg',
    srcWebp: '/images/gallery/p1.webp',
    alt: 'Private massage therapy treatment room with warm lighting and fresh linens',
  },
  {
    id: 'clinic-hallway',
    title: 'Private Treatment Corridor',
    caption: 'Clean, accessible hallway connecting private treatment suites and the open gym.',
    category: 'Reception & Hallway',
    srcJpg: '/images/gallery/p2.jpg',
    srcWebp: '/images/gallery/p2.webp',
    alt: 'Clean clinic hallway with recessed lighting leading to private treatment rooms',
  },
  {
    id: 'chiro-treatment-suite',
    title: 'Chiropractic & Assessment Suite',
    caption: 'Dedicated treatment room equipped with specialized chiropractic adjusting table.',
    category: 'Treatment Rooms',
    srcJpg: '/images/gallery/p3.jpg',
    srcWebp: '/images/gallery/p3.webp',
    alt: 'Private chiropractic treatment room with adjusting table and wall mirror',
  },
  {
    id: 'exercise-cardio-zone',
    title: 'Active Rehab & Cardio Corner',
    caption: 'Treadmill, recumbent bike, balance balls, and resistance weights for guided recovery.',
    category: 'Rehabilitation Gym',
    srcJpg: '/images/gallery/p6.jpg',
    srcWebp: '/images/gallery/p6.webp',
    alt: 'Active rehabilitation space with treadmill, stationary bike, stability balls, and floor mats',
  },
  {
    id: 'clinic-gym-view',
    title: 'Treatment Tables & Open Floor',
    caption: 'Spacious open treatment area supporting manual therapy and guided exercise.',
    category: 'Rehabilitation Gym',
    srcJpg: '/images/gallery/p4.jpg',
    srcWebp: '/images/gallery/p4.webp',
    alt: 'View across the physiotherapy clinic floor showing treatment tables and exercise seating',
  },
  {
    id: 'clinic-exterior-transit',
    title: 'Cityscape Storefront & Transit Access',
    caption: 'Convenient ground-floor access at #108, 3880 104 Avenue NE near Calgary Transit Route 100.',
    category: 'Clinic Exterior',
    srcJpg: '/images/gallery/p5.jpg',
    srcWebp: '/images/gallery/p5.webp',
    alt: 'Exterior view of Cityscape Sewa Physiotherapy storefront beside parking and Calgary Transit bus stop 100',
  },
  {
    id: 'clinic-signage',
    title: 'Evening Storefront Signage',
    caption: 'Clearly visible clinic entrance in Cityscape plaza, Northeast Calgary.',
    category: 'Clinic Exterior',
    srcJpg: '/images/clinic/about1.jpg',
    srcWebp: '/images/clinic/about1.webp',
    alt: 'Exterior storefront signage reading Physiotherapy Massage Chiropractor at Cityscape Sewa Clinic',
  },
];
