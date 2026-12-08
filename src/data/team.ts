export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  credentials?: string;
  department: 'Physiotherapy' | 'Chiropractic' | 'Acupuncture' | 'Dietitian' | 'Massage Therapy';
  experienceSummary?: string;
  bio: string[];
  imageJpg?: string;
  imageWebp?: string;
  imageAlt?: string;
  photoNote?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'bijish',
    name: 'Bijish',
    designation: 'Physiotherapist',
    credentials: 'BPT, MPT',
    department: 'Physiotherapy',
    experienceSummary: '10+ years clinical experience',
    bio: [
      'Bijish completed his Bachelor of Physiotherapy in 2004 and obtained his Master of Physiotherapy degree in 2006. During his 10+ years of experience, he has had the privilege of treating patients of all ages and backgrounds in various multidisciplinary settings.',
      'Bijish has experience working with a wide variety of musculoskeletal and neurological injuries. His assessments focus on targeting the root cause of injury in order to rehabilitate and prevent future injuries. He uses a hands-on manual therapy based approach with appropriate exercise prescription and electrotherapy to aid treatment.',
      'Bijish also has a background in sports physiotherapy, having worked as a team physiotherapist for the Ajman (UAE) volleyball team, and holds certifications in Functional Dry Needling and Kinesio Taping.',
    ],
    imageJpg: '/images/team/bijish.jpg',
    imageWebp: '/images/team/bijish.webp',
    imageAlt: 'Bijish, Physiotherapist (BPT, MPT)',
  },
  {
    id: 'shimpy',
    name: 'Shimpy',
    designation: 'Physiotherapist',
    credentials: 'BPT, MPT',
    department: 'Physiotherapy',
    experienceSummary: 'Sports & Clinical Physiotherapy',
    bio: [
      'Shimpy completed her Bachelor of Physiotherapy in 2006 and obtained her Master of Sports Physiotherapy in 2008. Dedicated to helping clients return to work, return to sports, and achieve pre-injury function, her strength lies in listening patiently and targeting the root cause of injury.',
      'She believes a broad, individualized approach is essential, incorporating manual therapy techniques, tailored exercise programs, ergonomic advice, pain management education, electrotherapeutic modalities, and structured home programs.',
      'Shimpy previously worked as a Sports Physiotherapist with PAP (Punjab Armed Police) in India and served as an Assistant Project Officer at the 2010 Commonwealth Games alongside clinical experience treating musculoskeletal and neurological injuries. Outside the clinic, she enjoys cycling, dancing, and badminton.',
    ],
    imageJpg: '/images/team/shimpy.jpg',
    imageWebp: '/images/team/shimpy.webp',
    imageAlt: 'Shimpy, Physiotherapist (BPT, MPT)',
  },
  {
    id: 'himani-goel',
    name: 'Himani Goel',
    designation: 'Physiotherapist',
    credentials: 'BPT, MPT · Pelvic Floor & AFCI',
    department: 'Physiotherapy',
    experienceSummary: 'Practicing in Calgary since 2010',
    bio: [
      'Himani’s first-hand connection to physiotherapy began at age 15 when physiotherapy helped her grandmother regain mobility after a spinal injury. She completed her Bachelor’s in Physiotherapy in 2005 from Amarjyoti Institute of Physiotherapy, Delhi University, and earned her Master’s in Physiotherapy (2006–2008) from Maharishi Dayanand University.',
      'She has worked in various physiotherapy settings in Calgary since 2010. She is a trained McKenzie therapist, has completed Cyriax diagnostic and treatment courses, is a certified Pelvic Floor therapist, and is certified in anatomical acupuncture from AFCI.',
      'Himani’s expertise spans musculoskeletal injuries, chronic pain, women’s health, spinal injuries, neurological conditions, geriatrics, and cardiorespiratory physiotherapy through comprehensive biopsychosocial assessment and customized hands-on care.',
    ],
    imageJpg: '/images/team/himani-goel.jpg',
    imageWebp: '/images/team/himani-goel.webp',
    imageAlt: 'Himani Goel, Physiotherapist',
  },
  {
    id: 'siju-john',
    name: 'Siju John',
    designation: 'Physiotherapist',
    credentials: 'Vestibular Rehab Certified',
    department: 'Physiotherapy',
    experienceSummary: '18+ years clinical experience',
    bio: [
      'Siju John graduated from Mangalore University, India in 1999 and has nearly 18 years of clinical experience across acute care, private practice, amputee rehabilitation, geriatric care, and pediatric rehabilitation in multispecialty hospitals in India and Canada.',
      'Siju holds Introductory and Advanced Vestibular Rehabilitation certifications alongside strong assessment skills, myofascial release techniques, and client-centered goal-oriented exercise prescriptions.',
      'Using a holistic, research-informed approach, Siju treats complex motor vehicle accident injuries, work-related injuries, post-surgical conditions, and neurological rehabilitation (such as Stroke, MS, and Parkinson’s).',
    ],
    imageJpg: '/images/team/siju-john.jpg',
    imageWebp: '/images/team/siju-john.webp',
    imageAlt: 'Siju John, Physiotherapist',
  },
  {
    id: 'samuel-lim',
    name: 'Dr. Samuel Lim',
    designation: 'Chiropractor',
    credentials: 'B.Sc., DC',
    department: 'Chiropractic',
    experienceSummary: 'Calgary native · Cum Laude UWS',
    bio: [
      'Born and raised in Calgary, Samuel pursued chiropractic studies after earning his B.Sc. degree from the University of Calgary. He attended Oregon’s University of Western States, graduating cum laude while also earning a second B.Sc. degree in Human Biology.',
      'Dr. Lim is committed to thorough, patient-centered care using diversified manual joint manipulation, low-force high-impulse Activator and Impulse instruments (a gentle option for acute pain or osteoporosis), Graston, Trigenics, and kinesiotaping.',
      'Outside the clinic, Samuel enjoys time with his wife and young children, as well as music, languages, volleyball, and ultimate frisbee.',
    ],
    imageJpg: '/images/team/samuel-lim.jpg',
    imageWebp: '/images/team/samuel-lim.webp',
    imageAlt: 'Dr. Samuel Lim, Chiropractor',
  },
  {
    id: 'chun-lan-song',
    name: 'Dr. Chun Lan Song',
    designation: 'Doctor of TCM & Acupuncturist',
    credentials: 'TCMD, R.Ac',
    department: 'Acupuncture',
    experienceSummary: 'Registered Acupuncturist in Alberta',
    bio: [
      'As a Doctor of Traditional Chinese Medicine and Registered Acupuncturist in Alberta, Dr. Song brings extensive experience to Cityscape Sewa Clinic. She begins treatments with gentle acupressure during assessment before progressing to acupuncture and cupping.',
      'She has treated many patients dealing with frozen shoulder, sciatic syndrome, migraines, anxiety, and insomnia—focusing on calm, reassuring sessions designed to restore bodily balance.',
    ],
    imageJpg: '/images/team/chun-lan-song.jpg',
    imageWebp: '/images/team/chun-lan-song.webp',
    imageAlt: 'Dr. Chun Lan Song, TCMD, R.Ac',
  },
  {
    id: 'brinda-rao',
    name: 'Brinda Rao',
    designation: 'Registered Dietitian',
    credentials: 'M.Sc., RD, CDE',
    department: 'Dietitian',
    experienceSummary: '15+ years experience in Nutrition',
    bio: [
      'Brinda Rao is a Registered Dietitian with over 15 years of experience in nutrition, providing evidence-based counselling for patients from multicultural and diverse backgrounds.',
      'Her areas of focus include preventative health, chronic disease management, pre-natal nutrition, and weight management education. As a Certified Diabetes Educator, Brinda also provides diabetes counselling and prevention planning to support healthy blood glucose control.',
    ],
    imageJpg: '/images/team/brinda-rao.jpg',
    imageWebp: '/images/team/brinda-rao.webp',
    imageAlt: 'Brinda Rao, Registered Dietitian (M.Sc., RD, CDE)',
  },
  {
    id: 'gitika-bindra',
    name: 'Gitika Bindra',
    designation: 'Registered Massage Therapist',
    credentials: 'RMT · RAPID NeuroFascial Reset',
    department: 'Massage Therapy',
    experienceSummary: '2,400 hrs training · Clinical Instructor',
    bio: [
      'With nearly 2,400 hours of massage therapy training and experience as a massage clinical instructor, Gitika Bindra helps alleviate tension and restrictions across muscles, tendons, ligaments, fascia, and nerves.',
      'Gitika is a certified RAPID NeuroFascial Reset provider and also holds certifications in hot stone and cupping massage alongside deep tissue, therapeutic, myofascial release, sports, relaxation, prenatal/postnatal, and Swedish massage.',
    ],
    imageJpg: '/images/team/gitika.jpg',
    imageWebp: '/images/team/gitika.webp',
    imageAlt: 'Gitika Bindra, Registered Massage Therapist (RMT)',
  },
  {
    id: 'tsion-tsega',
    name: 'Tsion Tsega',
    designation: 'Registered Massage Therapist',
    credentials: 'RMT',
    department: 'Massage Therapy',
    experienceSummary: '3+ years clinical massage',
    bio: [
      'Tsion grew up in Addis Ababa, Ethiopia and loves helping clients in Calgary feel better through tailored massage techniques that ease muscle and joint pain, reduce stress and anxiety, improve mobility, and support better sleep.',
      'She is certified in dynamic cupping, hot stones, relaxation, deep tissue, therapeutic, myofascial release, stretching, prenatal and postnatal care, aromatherapy, and advanced orthopedic massage.',
    ],
    imageJpg: '/images/team/tsion-tsega.jpg',
    imageWebp: '/images/team/tsion-tsega.webp',
    imageAlt: 'Tsion Tsega, Registered Massage Therapist (RMT)',
  },
  {
    id: 'kam-sum-yue',
    name: 'Kam Sum Yue',
    designation: 'Registered Massage Therapist',
    credentials: 'RMT',
    department: 'Massage Therapy',
    experienceSummary: 'Orthopaedic & TCM focus',
    bio: [
      'Kam Sum is a Registered Massage Therapist and student of Chinese Medicine and Acupuncture. He applies massage therapy to address dysfunctions identified through orthopaedic assessment, providing individualized care for pain relief and improved mobility.',
    ],
    imageJpg: '/images/team/kam-sum-yue.jpg',
    imageWebp: '/images/team/kam-sum-yue.webp',
    imageAlt: 'Kam Sum Yue, Registered Massage Therapist',
  },
  {
    id: 'khushali-raval',
    name: 'Khushali Raval',
    designation: 'Physiotherapist',
    department: 'Physiotherapy',
    bio: [
      'Listed on the Cityscape Sewa Physiotherapy directory as a Physiotherapist. Please contact our front desk at 587-707-4466 to confirm current schedule availability.',
    ],
    photoNote: 'Portrait not published on original clinic site.',
  },
];
