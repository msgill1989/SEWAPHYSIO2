export interface PatientTestimonial {
  id: string;
  author: string;
  quote: string;
  contextLabel: string;
}

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'shaikh-arif',
    author: 'Shaikh Arif',
    contextLabel: 'Patient Review · Cityscape Clinic',
    quote:
      'I honestly have been to too many places for my injuries treatments in past, but I have never visited a place like Sewa. First thing first, their customer service is outstanding, secondly staff is super friendly and the main thing is service provider is highly knowledgeable. Dr. Shimbi and her husband both took care of me as though I was their family member. So happy to be there. Thank you Sewa Physiotherapy.',
  },
  {
    id: 'pankaj-panghaal',
    author: 'Pankaj Panghaal',
    contextLabel: 'Patient Review · Cityscape Clinic',
    quote:
      'Superb treatment, very experienced and co-operative staff, soft spoken, easy to access. They gave me more time than my appointment just for better treatment—they go out of the box to help you. From my experience, no complaints whatsoever.',
  },
  {
    id: 'anil-verma',
    author: 'Anil Verma',
    contextLabel: 'Patient Review · Cityscape Clinic',
    quote:
      'Thanks a lot to Shimpy for providing excellent service. She has great experience and very good understanding in her field. All staff members are very cooperative. I would highly recommend this facility for great service and great staff working in.',
  },
  {
    id: 'jagroop-singh-pandher',
    author: 'Jagroop Singh Pandher',
    contextLabel: 'Ankle Physiotherapy · Cityscape Clinic',
    quote:
      'I got ankle physiotherapy treatment from Miss Shimpy and Mr. Gopal in the last 3 months. She listened to my problem in detail and then started the exercises and explained everything in an easy understandable way. The clinic is clean, silent and peaceful. They always started my treatment within 2-3 mins on showup without any delay. Recommended!',
  },
  {
    id: 'harpreet-brar',
    author: 'Harpreet Brar',
    contextLabel: 'Knee Rehabilitation · Cityscape Clinic',
    quote:
      'I’m very happy with my wonderful experience at Sewa Physiotherapy and Massage Clinic. I would like to specially thank Shimpy and Gopal—they are very engaged with my care and explained very well about my knee injury, and I’ve seen marked improvement over time by following their advice. They are very professional and friendly. I would highly recommend this place to anyone who is looking for a good experience.',
  },
  {
    id: 'pamela-araujo',
    author: 'Pamela Araujo',
    contextLabel: 'Acupuncture · Cityscape Clinic',
    quote:
      'Moved to the same area and decided to try, had my first appointment with Joanie (Acupuncture), I really liked her, she is very knowledgeable... the clinic is very new, modern and clean. Will be back for a few more sessions. I definitely recommend this place and will be trying their massage very soon as well.',
  },
];
