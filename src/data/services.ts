export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ClinicService {
  slug: string;
  path: string;
  departmentValue: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string[];
  benefitsHeading: string;
  benefits: string[];
  whatToExpect: {
    step: string;
    title: string;
    detail: string;
  }[];
  faqs: ServiceFAQ[];
  imageJpg: string;
  imageWebp: string;
  imageAlt: string;
  roomImageJpg: string;
  roomImageWebp: string;
  roomImageAlt: string;
  iconName: 'Activity' | 'Bone' | 'Sparkles' | 'Apple' | 'HandHeart';
  seoTitle: string;
  seoDescription: string;
}

export const CLINIC_SERVICES: ClinicService[] = [
  {
    slug: 'physiotherapy',
    path: '/services/physiotherapy',
    departmentValue: 'Physiotherapy',
    title: 'Physiotherapy',
    shortTitle: 'Physiotherapy',
    summary:
      'Restore, maintain, and maximize strength, joint mobility, and everyday movement through personalized hands-on rehabilitation.',
    overview: [
      'Physiotherapy is a regulated healthcare profession that assists people in restoring, maintaining, and maximizing their strength, function, movement, and overall well-being. At Cityscape Sewa Physiotherapy in Northeast Calgary, care plans are tailored to target the root cause of discomfort or limitation.',
      'Whether you are recovering from a motor vehicle accident, a work-related injury under WCB, a sports setback, post-surgical rehabilitation, pelvic floor concerns, or a neurological or vestibular condition, our physiotherapists combine thorough assessment with guided exercise and manual therapy.',
    ],
    benefitsHeading: 'How Physiotherapy Supports Your Recovery',
    benefits: [
      'Managing acute and chronic conditions, activity limitations, and participation restrictions',
      'Improving and maintaining optimal functional independence and physical performance',
      'Rehabilitating injury and the effects of disease or disability with therapeutic exercise programs and other interventions',
      'Educating and planning maintenance and support programs to prevent re-occurrence, re-injury, or functional decline',
      'Promoting optimal mobility, physical activity, and overall health and wellness',
      'Decreasing pain while improving joint mobility, strength, coordination, and cardio-respiratory function',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Comprehensive Assessment',
        detail:
          'Your physiotherapist reviews your health history, injury mechanism, and daily movement goals while evaluating joint mobility, strength, and posture.',
      },
      {
        step: '02',
        title: 'Personalized Treatment Plan',
        detail:
          'Depending on your assessment findings, sessions may combine hands-on manual therapy, therapeutic exercise prescription, ergonomic guidance, and electrotherapeutic modalities.',
      },
      {
        step: '03',
        title: 'Guided Home Exercises & Prevention',
        detail:
          'You leave with practical education and a manageable home exercise routine aimed at supporting steady progress and reducing the risk of re-injury.',
      },
    ],
    faqs: [
      {
        question: 'Do I need a doctor’s referral for physiotherapy in Calgary?',
        answer:
          'In Alberta, you generally do not need a physician’s referral to book a physiotherapy assessment. However, some extended health insurance plans or specific claim types may request one—please check your plan details or call our clinic at 587-707-4466.',
      },
      {
        question: 'Do you treat motor vehicle accident (MVA) and WCB injuries?',
        answer:
          'Yes. Cityscape Sewa Physiotherapy treats patients recovering from motor vehicle accidents, work-related injuries through WCB, sports injuries, neurological conditions, and vestibular concerns.',
      },
      {
        question: 'What should I wear to my first physiotherapy appointment?',
        answer:
          'Wear comfortable, loose-fitting clothing and supportive footwear that allow easy movement and let your physiotherapist assess the affected joint or area comfortably.',
      },
    ],
    imageJpg: '/images/services/physiotherapy.jpg',
    imageWebp: '/images/services/physiotherapy.webp',
    imageAlt: 'Physiotherapist performing a hands-on shoulder and upper back assessment in the clinic',
    roomImageJpg: '/images/gallery/p7.jpg',
    roomImageWebp: '/images/gallery/p7.webp',
    roomImageAlt: 'Open physiotherapy treatment floor with adjustable tables and rehabilitation equipment',
    iconName: 'Activity',
    seoTitle: 'Physiotherapy in Cityscape, NE Calgary | Cityscape Sewa Clinic',
    seoDescription:
      'Evidence-informed physiotherapy in Cityscape, NE Calgary for MVA injuries, WCB claims, sports recovery, pelvic floor, and vestibular rehabilitation.',
  },
  {
    slug: 'chiropractic',
    path: '/services/chiropractic',
    departmentValue: 'Chiropractic',
    title: 'Chiropractic Care',
    shortTitle: 'Chiropractic',
    summary:
      'Non-invasive, hands-on diagnosis and care for disorders related to the spine, pelvis, joints, and nervous system.',
    overview: [
      'Chiropractic is a non-invasive, hands-on healthcare discipline focused on the musculoskeletal system. Chiropractors provide diagnosis, treatment, and preventive care for disorders related to the spine, pelvis, nervous system, and extremity joints.',
      'After taking a complete health history and performing a thorough assessment, our chiropractic care can combine manual or low-force instrument techniques, therapeutic exercise, and practical lifestyle guidance tailored to your comfort level and clinical needs.',
    ],
    benefitsHeading: 'Common Reasons Patients Seek Chiropractic Care',
    benefits: [
      'Back pain and lower back discomfort',
      'Neck pain and stiffness',
      'Headaches and tension-related discomfort',
      'Whiplash and motor vehicle accident recovery',
      'Strains, sprains, work injuries, and sports injuries',
      'Arthritis and limited range of motion in the back, shoulder, neck, or limbs',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Health History & Spinal Assessment',
        detail:
          'Your chiropractor takes a complete history and evaluates joint motion, spinal alignment, posture, and neuromuscular function.',
      },
      {
        step: '02',
        title: 'Tailored Manual or Gentle Instrument Care',
        detail:
          'Care is adapted to each patient’s comfort and condition, ranging from diversified manual joint manipulation to gentle low-force Activator or Impulse instrument techniques.',
      },
      {
        step: '03',
        title: 'Supportive Exercise & Lifestyle Guidance',
        detail:
          'Your management plan may include rehabilitative stretches, soft-tissue support, and posture or ergonomic recommendations for daily life.',
      },
    ],
    faqs: [
      {
        question: 'Are gentle, low-force chiropractic options available?',
        answer:
          'Yes. In addition to traditional manual joint manipulation, gentle low-force high-impulse techniques using Activator and Impulse instruments are available for patients who prefer a softer approach or experience acute pain.',
      },
      {
        question: 'Can chiropractic care help alongside physiotherapy or massage?',
        answer:
          'Many patients benefit from coordinated care under one roof, combining chiropractic joint mobility work with physiotherapy rehabilitation or registered massage therapy.',
      },
      {
        question: 'What conditions are commonly assessed during a chiropractic visit?',
        answer:
          'Common reasons include back pain, neck pain, headaches, whiplash, strains and sprains, arthritis-related stiffness, and restricted movement in the shoulders, neck, back, or limbs.',
      },
    ],
    imageJpg: '/images/services/chiropractic.jpg',
    imageWebp: '/images/services/chiropractic.webp',
    imageAlt: 'Chiropractic neck and cervical spine assessment in clinic',
    roomImageJpg: '/images/gallery/p3.jpg',
    roomImageWebp: '/images/gallery/p3.webp',
    roomImageAlt: 'Private chiropractic suite equipped with specialized adjusting table',
    iconName: 'Bone',
    seoTitle: 'Chiropractor in Cityscape, NE Calgary | Cityscape Sewa Clinic',
    seoDescription:
      'Hands-on chiropractic care in Cityscape, NE Calgary for back pain, neck pain, headaches, whiplash, and joint mobility.',
  },
  {
    slug: 'acupuncture',
    path: '/services/acupuncture',
    departmentValue: 'Acupuncture',
    title: 'Acupuncture & Traditional Chinese Medicine',
    shortTitle: 'Acupuncture',
    summary:
      'Traditional Chinese Medicine pattern assessment, gentle acupuncture, acupressure, and cupping to restore balance and ease tension.',
    overview: [
      'Mapped and documented for thousands of years, acupuncture points sit along specific meridians on the surface of the body, each with distinct clinical indications. Point selection and stimulation are guided by Traditional Chinese Medicine energy and pattern diagnosis.',
      'By combining carefully selected exterior points, acupuncture works to support internal balance and calm varied symptoms tied to the underlying imbalance—complemented when appropriate by gentle acupressure and cupping.',
    ],
    benefitsHeading: 'Areas Commonly Supported by Acupuncture',
    benefits: [
      'Shoulder discomfort including frozen shoulder and localized stiffness',
      'Sciatic discomfort, back tension, and musculoskeletal aches',
      'Headaches and migraines',
      'Stress, anxiety, and nervous system tension',
      'Sleep disturbances and insomnia',
      'General body balance and relaxation alongside rehabilitation care',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Pattern & Symptom Assessment',
        detail:
          'Your practitioner reviews your symptoms, sleep, energy, and health history—often beginning with gentle acupressure while assessing areas of tension.',
      },
      {
        step: '02',
        title: 'Calm, Gentle Treatment',
        detail:
          'Fine, sterile, single-use needles are placed at targeted points in a quiet, relaxing treatment room. Cupping therapy may also be incorporated when suitable.',
      },
      {
        step: '03',
        title: 'Gradual Restoration & Follow-Up',
        detail:
          'Sessions are paced to help you feel comfortable and relaxed, with recommendations tailored to how your body responds over time.',
      },
    ],
    faqs: [
      {
        question: 'Is acupuncture painful?',
        answer:
          'Acupuncture uses ultra-fine sterile needles. Most patients feel little more than a brief, mild sensation or gentle warmth and find sessions deeply relaxing.',
      },
      {
        question: 'Are cupping and acupressure offered with acupuncture?',
        answer:
          'Yes. Treatments frequently begin with gentle acupressure assessment and may include cupping alongside acupuncture based on your Traditional Chinese Medicine assessment.',
      },
      {
        question: 'Who provides acupuncture at the clinic?',
        answer:
          'Acupuncture and Traditional Chinese Medicine treatments are provided by a Registered Acupuncturist in Alberta; please call 587-707-4466 to confirm current clinic hours and practitioner availability.',
      },
    ],
    imageJpg: '/images/services/acupuncture.jpg',
    imageWebp: '/images/services/acupuncture.webp',
    imageAlt: 'Practitioner gently placing a fine sterile acupuncture needle during treatment',
    roomImageJpg: '/images/gallery/p2.jpg',
    roomImageWebp: '/images/gallery/p2.webp',
    roomImageAlt: 'Quiet clinic corridor leading to private acupuncture treatment suites',
    iconName: 'Sparkles',
    seoTitle: 'Acupuncture in Cityscape, NE Calgary | Cityscape Sewa Clinic',
    seoDescription:
      'Registered Acupuncture and Traditional Chinese Medicine in Cityscape, NE Calgary including acupressure and cupping therapy.',
  },
  {
    slug: 'dietitian',
    path: '/services/dietitian',
    departmentValue: 'Dietitian',
    title: 'Registered Dietitian Services',
    shortTitle: 'Dietitian',
    summary:
      'Evidence-based, culturally respectful nutrition counselling from a regulated nutrition professional.',
    overview: [
      'A Registered Dietitian is a degree-qualified health professional regulated by law and governed by an ethical code to deliver practical, safe advice grounded in current scientific evidence.',
      'Serving Calgary’s diverse Northeast communities, our dietitian services provide respectful, realistic nutrition guidance tailored to your cultural food traditions, medical needs, and everyday family routine.',
    ],
    benefitsHeading: 'Who Can Benefit from Seeing a Registered Dietitian',
    benefits: [
      'Diabetes management and diabetes prevention planning',
      'Food allergies and food intolerances',
      'Gastroenterology and digestive health concerns',
      'Weight management education and preventative health',
      'Pre-natal and family nutrition guidance',
      'Support for chronic conditions including renal, oncology, mental health, and cardiovascular nutrition',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Nutrition & Lifestyle Review',
        detail:
          'You discuss your medical history, lab or clinical context, dietary preferences, and daily eating patterns in a supportive setting.',
      },
      {
        step: '02',
        title: 'Practical, Culturally Sensitive Plan',
        detail:
          'Rather than restrictive one-size-fits-all rules, you receive evidence-based nutrition strategies adapted to the foods you and your family enjoy.',
      },
      {
        step: '03',
        title: 'Ongoing Education & Monitoring',
        detail:
          'Follow-up consultations help fine-tune meal strategies, blood glucose or digestive goals, and sustainable everyday habits.',
      },
    ],
    faqs: [
      {
        question: 'How is a Registered Dietitian different from a general nutritionist?',
        answer:
          'In Canada, Registered Dietitians are university-trained, regulated health professionals bound by provincial legislation and professional ethical standards to provide evidence-based nutrition care.',
      },
      {
        question: 'Can nutrition counselling accommodate South Asian and multicultural diets?',
        answer:
          'Yes. Counselling is specifically designed to support patients from diverse multicultural backgrounds using familiar, realistic food choices.',
      },
      {
        question: 'Can I book a dietitian visit for diabetes prevention or blood sugar support?',
        answer:
          'Yes. Diabetes education, prevention planning, and blood glucose management are core areas of nutritional counselling offered through our clinic.',
      },
    ],
    imageJpg: '/images/services/dietitian.jpg',
    imageWebp: '/images/services/dietitian.webp',
    imageAlt: 'Dietitian nutrition consultation with fresh fruit and measuring tape',
    roomImageJpg: '/images/clinic/about2.jpg',
    roomImageWebp: '/images/clinic/about2.webp',
    roomImageAlt: 'Cityscape Sewa Clinic front reception area welcoming nutrition consultation patients',
    iconName: 'Apple',
    seoTitle: 'Registered Dietitian in NE Calgary | Cityscape Sewa Clinic',
    seoDescription:
      'Evidence-based nutrition counselling in Cityscape, NE Calgary for diabetes, digestive health, prenatal nutrition, and chronic disease support.',
  },
  {
    slug: 'massage-therapy',
    path: '/services/massage-therapy',
    departmentValue: 'Massage Therapy',
    title: 'Massage Therapy',
    shortTitle: 'Massage Therapy',
    summary:
      'Hands-on therapeutic and relaxation massage targeting muscles, fascia, tendons, ligaments, and joints.',
    overview: [
      'Massage therapy consists primarily of hands-on manipulation of the soft tissues of the body—specifically muscles, connective tissue, tendons, ligaments, and joints—to relieve tension, reduce discomfort, and optimize movement.',
      'Whether you are seeking targeted rehabilitation for muscle strains and myofascial restrictions or calm restorative relief from everyday stress, our Registered Massage Therapists tailor pressure and technique to your goals.',
    ],
    benefitsHeading: 'Massage Styles & Conditions Supported',
    benefits: [
      'Deep tissue, therapeutic, myofascial release, and trigger point massage',
      'Swedish relaxation massage, hot stone massage, and cupping',
      'Sports massage and assisted stretching for active recovery',
      'Prenatal and postnatal massage for expectant and new mothers',
      'Support for headaches, stress-related sleep difficulties, and anxiety',
      'Relief for soft tissue strains, myofascial pain, and temporomandibular (TMJ) jaw tension',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Intake & Focused Consultation',
        detail:
          'Your Registered Massage Therapist reviews areas of soreness, injury history, and your preferred pressure before starting.',
      },
      {
        step: '02',
        title: 'Customized Hands-On Session',
        detail:
          'In a quiet, private treatment room, your therapist applies tailored soft-tissue techniques—such as myofascial release, deep tissue, cupping, or soothing Swedish strokes.',
      },
      {
        step: '03',
        title: 'Post-Session Care Tips',
        detail:
          'After your treatment, you receive straightforward hydration, stretching, or posture tips to help prolong your comfort between visits.',
      },
    ],
    faqs: [
      {
        question: 'What types of massage are offered at Cityscape Sewa Clinic?',
        answer:
          'Offerings include therapeutic massage, deep tissue, Swedish relaxation, sports massage, myofascial release, trigger point therapy, prenatal/postnatal massage, hot stone, cupping, head massage, and assisted stretching.',
      },
      {
        question: 'Can I request a specific pressure level or treatment focus?',
        answer:
          'Always. Your therapist checks in with you before and during the session so pressure and focus match your comfort and recovery goals.',
      },
      {
        question: 'Is massage therapy available on evenings and weekends?',
        answer:
          'Clinic hours run Monday to Friday from 9 AM to 8 PM and Saturday to Sunday from 10 AM to 5 PM. Request your preferred time online or call 587-707-4466 to check therapist openings.',
      },
    ],
    imageJpg: '/images/services/massage.jpg',
    imageWebp: '/images/services/massage.webp',
    imageAlt: 'Registered Massage Therapist performing gentle therapeutic back massage',
    roomImageJpg: '/images/gallery/p1.jpg',
    roomImageWebp: '/images/gallery/p1.webp',
    roomImageAlt: 'Private massage therapy suite with warm ambient lighting and fresh linens',
    iconName: 'HandHeart',
    seoTitle: 'Massage Therapy in Cityscape, NE Calgary | Cityscape Sewa Clinic',
    seoDescription:
      'Registered Massage Therapy in Cityscape, NE Calgary offering deep tissue, therapeutic, prenatal, sports, hot stone, and relaxation massage.',
  },
];

export interface ConditionNeed {
  id: string;
  title: string;
  description: string;
  recommendedDepartment: string;
  servicePath: string;
}

export const CONDITIONS_AND_NEEDS: ConditionNeed[] = [
  {
    id: 'mva',
    title: 'Motor Vehicle Accident Injuries',
    description:
      'Structured assessment and hands-on rehabilitation for whiplash, neck stiffness, back pain, and soft-tissue injuries following a collision.',
    recommendedDepartment: 'Physiotherapy',
    servicePath: '/services/physiotherapy',
  },
  {
    id: 'wcb',
    title: 'Work-Related Injuries & WCB',
    description:
      'Coordinated recovery plans for workplace strains, sprains, and repetitive injuries focused on safe functional return to work.',
    recommendedDepartment: 'Physiotherapy',
    servicePath: '/services/physiotherapy',
  },
  {
    id: 'sports',
    title: 'Sports Injuries',
    description:
      'Targeted joint rehabilitation, manual therapy, dry needling, and progressive strength conditioning to help active patients return safely to play.',
    recommendedDepartment: 'Physiotherapy',
    servicePath: '/services/physiotherapy',
  },
  {
    id: 'msk',
    title: 'Musculoskeletal Conditions',
    description:
      'Care for back pain, neck tension, shoulder stiffness, joint arthritis, sprains, and everyday postural discomfort.',
    recommendedDepartment: 'Chiropractic',
    servicePath: '/services/chiropractic',
  },
  {
    id: 'neuro',
    title: 'Neurological Conditions',
    description:
      'Compassionate, goal-oriented mobility and functional rehabilitation supporting patients living with stroke, MS, or Parkinson’s.',
    recommendedDepartment: 'Physiotherapy',
    servicePath: '/services/physiotherapy',
  },
  {
    id: 'vestibular',
    title: 'Vestibular Rehabilitation',
    description:
      'Focused assessment and balance-retraining exercises for dizziness, vertigo, and inner-ear balance challenges.',
    recommendedDepartment: 'Physiotherapy',
    servicePath: '/services/physiotherapy',
  },
];
