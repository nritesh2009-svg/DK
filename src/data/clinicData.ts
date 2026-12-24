const BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';

export const assetPath = (filename: string): string =>
  `${BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`}assets/aistudio/${filename}`;

export type ServiceCategory =
  | 'All'
  | 'Screening & Diagnostics'
  | 'Endodontics & Surgery'
  | 'Restorative & Cosmetic'
  | 'Urgent & Preventive';

export type ReviewTag =
  | 'All'
  | 'Painless Procedure'
  | 'Polite Doctor'
  | 'Hygienic Clinic'
  | 'Cavity Filling'
  | 'RCT';

export interface ClinicService {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'All'>;
  summary: string;
  details: string;
  duration: string;
  visitNote: string;
  iconKey: 'feather' | 'sparkle' | 'smile' | 'cross' | 'scan' | 'shield' | 'heart' | 'stethoscope';
  featured: boolean;
}

export interface ClinicReview {
  id: string;
  author: string;
  badge: string;
  timeAgo: string;
  rating: number;
  excerpt: string;
  tags: Exclude<ReviewTag, 'All'>[];
  ownerReply?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type GalleryCategory = 'All' | 'Clinic & Care' | 'Technology' | 'Brand';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  src: string;
  alt: string;
  objectPositionClass?: string;
  scaleClass?: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  objectPositionClass?: string;
  paragraphs: string[];
  takeaways: string[];
}

export const CLINIC_INFO = {
  name: 'DK Dental Clinic and Oral Cancer Screening Centre',
  shortName: 'DK Dental Clinic',
  hindiName: 'डीके डेंटल क्लिनिक',
  doctorName: 'Dr. Rajnish Pandey',
  rating: 4.9,
  reviewCount: 156,
  phoneDisplay: '094511 69888',
  phoneHref: 'tel:09451169888',
  whatsappNumber: '919451169888',
  addressLine1: 'Shop No. 19, Kanchanpur Tower, near Chawla Restaurant & Party Hall',
  addressLine2: 'Mohaddipur, Gorakhpur, Uttar Pradesh 273009',
  plusCode: 'PCX2+XW Gorakhpur, Uttar Pradesh',
  hoursSummary: 'Open · Closes 8 PM',
  holidayNote: "Hours may vary on holidays such as Hazarat Ali's Birthday.",
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m16!1m11!1m3!1d3!2d83.40221199999999!3d26.7499342!2m2!1f0!2f90!3m2!1i1024!2i768!4f75!3m3!1m2!1s0x39914499fb21b839%3A0xc93cff42d6fc0275!2sDK%20Dental%20Clinic%20and%20Oral%20Cancer%20Screening%20Centre!4v1798029976608',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=DK+Dental+Clinic+and+Oral+Cancer+Screening+Centre+Mohaddipur+Gorakhpur+273009',
  logoImage: assetPath('image_481b6947.png'),
  heroDoctorImage: assetPath('image_33e873df.png'),
  doctorPortraitReal: assetPath('image_dc6086a8.png'),
  clinicMicroscopeImage: assetPath('image_09b4c96b.png'),
  familyCareImage: assetPath('image_a763177d.png'),
  servicesOverviewImage: assetPath('image_41d27650.png'),
  classicBannerImage: assetPath('image_1ebf415b.png'),
} as const;

export const HIGHLIGHTS = [
  'Painless procedures',
  'One-sitting RCT & cavity fillings',
  'Oral cancer screening',
  'Cosmetic dentistry',
  'Emergency dental care',
  'Wheelchair-accessible entrance & seating',
  'Restroom on-site',
  'LGBTQ+ friendly',
  'Google Pay & NFC mobile payments',
] as const;

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'painless-rct',
    code: '01',
    title: 'Painless Root Canal & Extractions',
    shortTitle: 'Painless Procedures',
    category: 'Endodontics & Surgery',
    summary:
      'Gentle local anesthesia and step-by-step guidance for comfortable one-sitting RCTs and smooth tooth removals.',
    details:
      'Whether saving an infected tooth with a single-sitting root canal treatment or safely removing a damaged tooth, every stage is explained clearly before we begin so anxious patients stay completely at ease.',
    duration: '30–60 min',
    visitNote: 'One-sitting RCT available when clinically suitable',
    iconKey: 'feather',
    featured: true,
  },
  {
    id: 'cavity-fillings',
    code: '02',
    title: 'Cavity Fillings & Restorations',
    shortTitle: 'Cavity Filling',
    category: 'Restorative & Cosmetic',
    summary:
      'Natural-looking, tooth-coloured composite restorations that strengthen decayed teeth without visible metal lines.',
    details:
      'Decay is removed conservatively while preserving healthy tooth structure. Ideal for single visits, including patients travelling home who need reliable, lasting restorative care at transparent pricing.',
    duration: '25–45 min',
    visitNote: 'Same-day tooth-coloured restorations',
    iconKey: 'sparkle',
    featured: true,
  },
  {
    id: 'cosmetic-dentistry',
    code: '03',
    title: 'Cosmetic Dentistry & Gap Closure',
    shortTitle: 'Cosmetic Dentistry',
    category: 'Restorative & Cosmetic',
    summary:
      'Conservative front-tooth gap closure, enamel contouring, and brightening tailored to natural facial harmony.',
    details:
      'Focused on affordable, minimally invasive smile improvements rather than unnecessary costly procedures. Dr. Pandey outlines every option honestly before you decide.',
    duration: '45–75 min',
    visitNote: 'Transparent comparison of treatment options',
    iconKey: 'smile',
    featured: true,
  },
  {
    id: 'emergency-care',
    code: '04',
    title: 'Emergency Dental Care',
    shortTitle: 'Emergency Care',
    category: 'Urgent & Preventive',
    summary:
      'Priority relief for sudden toothache, oral mucosal wounds, swelling, broken teeth, and accidental trauma.',
    details:
      'Prompt diagnosis and calm stabilization for urgent dental pain or mouth injuries, helping Gorakhpur families receive timely care without hospital-level overwhelm.',
    duration: 'Same-day priority',
    visitNote: 'Call 094511 69888 ahead for urgent slots',
    iconKey: 'cross',
    featured: true,
  },
  {
    id: 'oral-cancer-screening',
    code: '05',
    title: 'Oral Cancer Screening & Diagnostics',
    shortTitle: 'Oral Cancer Screening',
    category: 'Screening & Diagnostics',
    summary:
      'Structured visual and clinical examination for non-healing ulcers, patches, lumps, and early oral lesions.',
    details:
      'Early detection saves lives. Recommended for adults using tobacco, pan masala, or gutka, or anyone noticing persistent mouth wounds, tooth tumors, or white/red patches. Evaluated calmly and confidentially.',
    duration: '20–30 min',
    visitNote: 'Early detection & clear follow-up guidance',
    iconKey: 'scan',
    featured: true,
  },
  {
    id: 'oral-surgery-tumor',
    code: '06',
    title: 'Tooth Tumor & Lesion Evaluation',
    shortTitle: 'Oral Surgery',
    category: 'Endodontics & Surgery',
    summary:
      'Careful evaluation and surgical management of cysts, growths, and persistent soft-tissue injuries.',
    details:
      'Supported by methodical diagnostic review and hygienic surgical protocols, with attentive post-procedure healing follow-ups.',
    duration: 'Consultation + planned care',
    visitNote: 'Individualized recovery plan provided',
    iconKey: 'shield',
    featured: false,
  },
  {
    id: 'family-checkup',
    code: '07',
    title: 'Family Check-Ups & Preventive Care',
    shortTitle: 'Preventive Care',
    category: 'Urgent & Preventive',
    summary:
      'Routine oral exams, scaling, and practical brushing guidance for children, adults, and senior family members.',
    details:
      'Trusted across generations in Gorakhpur for honest advice—never recommending unnecessary tests or procedures.',
    duration: '20–40 min',
    visitNote: 'Appointments recommended before evening rush',
    iconKey: 'heart',
    featured: false,
  },
  {
    id: 'digital-diagnosis',
    code: '08',
    title: 'Digital Diagnostics & Treatment Planning',
    shortTitle: 'Diagnostics',
    category: 'Screening & Diagnostics',
    summary:
      'Clear explanation of radiographic findings and treatment pathways before any procedure begins.',
    details:
      'Patients view their findings alongside Dr. Rajnish Pandey and leave knowing the exact purpose, timeline, and approximate cost of every recommended step.',
    duration: '20 min',
    visitNote: 'Clear written guidance on request',
    iconKey: 'stethoscope',
    featured: false,
  },
];

export const TIME_SLOTS = [
  'Morning (10:00 AM – 12:30 PM)',
  'Afternoon (1:00 PM – 4:00 PM)',
  'Evening (4:30 PM – 7:45 PM)',
  'Urgent Same-Day Slot',
] as const;

export const RATING_DISTRIBUTION = [
  {stars: 5, percent: 94},
  {stars: 4, percent: 4},
  {stars: 3, percent: 1},
  {stars: 2, percent: 0.5},
  {stars: 1, percent: 0.5},
] as const;

export const REVIEW_TAG_COUNTS: Record<ReviewTag, number> = {
  All: 156,
  'Painless Procedure': 13,
  'Polite Doctor': 11,
  'Hygienic Clinic': 5,
  'Cavity Filling': 2,
  RCT: 4,
};

export const CLINIC_REVIEWS: ClinicReview[] = [
  {
    id: 'r-anjali',
    author: 'Anjali Srivastava',
    badge: '3 reviews',
    timeAgo: 'a month ago',
    rating: 5,
    excerpt:
      'I recently visited DK Dental Clinic for a tooth extraction, and I could not be more satisfied with the level of care I received. From the moment I stepped inside, I was thoroughly impressed by the clinic environment—exceptionally clean and welcoming.',
    tags: ['Painless Procedure', 'Hygienic Clinic'],
    ownerReply: 'Thanks',
  },
  {
    id: 'r-puneet',
    author: 'Puneet Mishra',
    badge: '7 reviews',
    timeAgo: 'a month ago',
    rating: 5,
    excerpt:
      'I visited DK Dental Clinic during my trip home from London and got a cavity filled by Dr. Rajnish Pandey. It was a great experience from start to finish.',
    tags: ['Cavity Filling', 'Painless Procedure'],
  },
  {
    id: 'r-abhishek',
    author: 'Abhishek Singh',
    badge: '2 reviews',
    timeAgo: '3 months ago',
    rating: 5,
    excerpt:
      'Really happy with my experience at D.K. Dental Clinic, Gorakhpur. Dr. Rajnish Pandey is very calm and friendly, and the best part is that he actually listens and explains everything properly before starting the treatment.',
    tags: ['Polite Doctor'],
    ownerReply: 'Thanks dear',
  },
  {
    id: 'r-shivangi',
    author: 'Shivangi Shaswat',
    badge: '2 reviews',
    timeAgo: '3 months ago',
    rating: 5,
    excerpt:
      'I had a really good experience with my tooth removal. I was quite nervous before the procedure, but the doctor was so calm, patient and reassuring that I felt comfortable very quickly. The procedure went really smoothly.',
    tags: ['Painless Procedure', 'Polite Doctor'],
    ownerReply: 'Thanks',
  },
  {
    id: 'r-shiwani',
    author: 'Shiwani Singh',
    badge: 'Local Guide · 53 photos',
    timeAgo: '4 months ago',
    rating: 5,
    excerpt:
      'I had my tooth extraction and tooth tumor treatment done by Dr. Rajnish Pandey, and I am truly grateful for the care I received.',
    tags: ['Painless Procedure', 'Polite Doctor'],
    ownerReply: 'Thank you',
  },
  {
    id: 'r-prabhat',
    author: 'Prabhat Pandey',
    badge: '3 reviews',
    timeAgo: 'a month ago',
    rating: 5,
    excerpt:
      'One of the kindest and most polite dentists in Gorakhpur. What makes him even more special is that he provides excellent dental treatment at a very affordable cost. Truly appreciate his dedication and humble nature.',
    tags: ['Polite Doctor'],
  },
  {
    id: 'r-priyanka',
    author: 'Priyanka',
    badge: '2 reviews',
    timeAgo: '7 months ago',
    rating: 5,
    excerpt:
      'The procedure was nearly painless and smooth. Dr. Rajnish cleared all my queries related to dental problems very politely. He is highly skilled, polite, and transparent in his approach.',
    tags: ['Painless Procedure', 'Polite Doctor'],
  },
  {
    id: 'r-language-lab',
    author: 'Language Lab',
    badge: '1 review',
    timeAgo: '7 months ago',
    rating: 5,
    excerpt:
      "One of the best doctors I have ever come across. He is soft spoken, polite and humble. Treatment is quite pocket friendly and doesn't charge for no reason.",
    tags: ['Polite Doctor'],
    ownerReply: 'Thank you so much.',
  },
  {
    id: 'r-mukta',
    author: 'Mukta Singh',
    badge: '5 reviews',
    timeAgo: '9 months ago',
    rating: 5,
    excerpt:
      'I had a great experience with Dr. Rajnish Pandey. The treatment was painless and clearly explained. The procedure was smooth and almost painless. The staff is friendly and the clinic is very hygienic.',
    tags: ['Painless Procedure', 'Hygienic Clinic', 'Polite Doctor'],
    ownerReply: 'Thanks',
  },
  {
    id: 'r-kishan',
    author: 'Kishan Maurya',
    badge: 'Local Guide · 19 reviews',
    timeAgo: '9 months ago',
    rating: 5,
    excerpt:
      'I went for RCT and got treated with no or little pain. Very good practitioner and experienced one in Gorakhpur. Should visit for dental care especially for a one sitting RCT when you are short of time.',
    tags: ['RCT', 'Painless Procedure'],
  },
  {
    id: 'r-payal',
    author: 'Payal Sadhwani',
    badge: '4 reviews',
    timeAgo: 'a year ago',
    rating: 5,
    excerpt:
      'I got my first RCT done here. I was really scared since it is an invasive procedure, but Dr. Rajnish was extremely polite and guided me through every step. The entire process went very smoothly.',
    tags: ['RCT', 'Polite Doctor', 'Painless Procedure'],
    ownerReply: 'Thanks dear, god bless you',
  },
  {
    id: 'r-atul',
    author: 'Atul Singh',
    badge: '1 review',
    timeAgo: 'a year ago',
    rating: 5,
    excerpt:
      'Recently had a root canal done by Dr. Rajnish Pandey—truly impressed. The procedure was smooth, painless, and professionally handled.',
    tags: ['RCT', 'Painless Procedure'],
    ownerReply: 'Thank you dear—keep brushing twice daily.',
  },
  {
    id: 'r-aryan',
    author: 'Aryan Shukla',
    badge: '1 review',
    timeAgo: 'a year ago',
    rating: 5,
    excerpt:
      'I recently visited DK Dental Clinic and Oral Cancer Screening Centre for cavity fillings for both myself and my mother, and it was an outstanding experience.',
    tags: ['Cavity Filling', 'Hygienic Clinic'],
    ownerReply: 'Thanks—encourages me to learn and serve more.',
  },
  {
    id: 'r-akriti',
    author: 'Akriti Agrawal',
    badge: 'Local Guide · 13 reviews',
    timeAgo: 'a year ago',
    rating: 5,
    excerpt:
      'Dr. Rajnish Pandey is one of the best doctors. The treatment is completely painless, and he takes great care of his patients. He explains everything clearly and treats everyone with kindness and professionalism.',
    tags: ['Painless Procedure', 'Polite Doctor'],
    ownerReply: 'Thanks',
  },
  {
    id: 'r-chanchal',
    author: 'Chanchal Agarwal',
    badge: 'Local Guide · 23 reviews',
    timeAgo: 'a year ago',
    rating: 5,
    excerpt:
      'As someone who has always had a lot of fear of dentists, I was so relieved by how Dr. Rajnish handled my visit. He took the time to explain my procedure and answered every question calmly.',
    tags: ['Polite Doctor', 'Hygienic Clinic'],
    ownerReply: 'Thanks',
  },
  {
    id: 'r-saurabh',
    author: 'Saurabh Jaiswal',
    badge: '5 reviews',
    timeAgo: '2 years ago',
    rating: 5,
    excerpt:
      'I had gaps between my two front teeth since childhood and was offered very costly treatments elsewhere. On my very first visit here, I got my treatment done at a very reasonable cost.',
    tags: ['Polite Doctor', 'RCT'],
  },
  {
    id: 'r-andrea',
    author: 'Andrea Boye',
    badge: '3 reviews',
    timeAgo: '2 years ago',
    rating: 5,
    excerpt:
      "Dr. Rajnish's practice stands out for its use of advanced technology and emphasis on patient comfort. For someone who dislikes clinics, visiting here felt calm and reassuring.",
    tags: ['Hygienic Clinic', 'Painless Procedure'],
    ownerReply: 'Thanks Andrea, such a positive soul you are.',
  },
  {
    id: 'r-apoorva',
    author: 'Apoorva Sahani',
    badge: '2 reviews',
    timeAgo: 'a month ago',
    rating: 5,
    excerpt: 'Doctor and staff behaviour was very good. Treatment was done very smoothly.',
    tags: ['Polite Doctor', 'Painless Procedure'],
  },
];

export const PATIENT_LOVE_HIGHLIGHTS = [
  {
    id: 'love-1',
    quote:
      'Dr. Rajnish Pandey is very calm and friendly—he actually listens and explains everything properly before starting treatment.',
    author: 'Abhishek Singh',
    theme: 'Calm & clear explanations',
  },
  {
    id: 'love-2',
    quote:
      'I went for a root canal and got treated with no or little pain. Ideal especially when you need a one-sitting RCT.',
    author: 'Kishan Maurya',
    theme: 'Gentle one-sitting RCT',
  },
  {
    id: 'love-3',
    quote:
      'From the moment I stepped inside, the clinic environment felt exceptionally clean, welcoming, and reassuring.',
    author: 'Anjali Srivastava',
    theme: 'Hygienic clinic ambience',
  },
  {
    id: 'love-4',
    quote:
      "Soft spoken, polite, and humble. Treatment is genuinely pocket friendly and doesn't charge for no reason.",
    author: 'Verified Google Reviewer',
    theme: 'Transparent & affordable care',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-operatory',
    title: 'Modern Treatment Suite',
    caption: 'Bright, calm consultation operatory equipped with digital panoramic imaging review.',
    category: 'Clinic & Care',
    src: assetPath('image_33e873df.png'),
    alt: 'DK Dental Clinic and Oral Cancer Screening Centre modern operatory in Gorakhpur',
    objectPositionClass: 'object-[18%_20%]',
  },
  {
    id: 'gal-doctor',
    title: 'Dr. Rajnish Pandey at the Clinic',
    caption: 'Lead Dentist dedicated to calm, transparent explanations before every procedure.',
    category: 'Clinic & Care',
    src: assetPath('image_dc6086a8.png'),
    alt: 'Dr. Rajnish Pandey standing inside DK Dental Clinic Gorakhpur',
    objectPositionClass: 'object-[50%_15%]',
  },
  {
    id: 'gal-microscope',
    title: 'Microscope-Assisted Dentistry',
    caption: 'Optical magnification supporting precision one-sitting root canals and oral checks.',
    category: 'Technology',
    src: assetPath('image_09b4c96b.png'),
    alt: 'Dr. Rajnish Pandey with dental operating microscope',
    objectPositionClass: 'object-[22%_68%]',
    scaleClass: 'scale-[1.22] origin-bottom-left',
  },
  {
    id: 'gal-banner',
    title: 'DK Dental Clinic Signage',
    caption: 'Recognizable clinic identity trusted across generations in Mohaddipur, Gorakhpur.',
    category: 'Brand',
    src: assetPath('image_1ebf415b.png'),
    alt: 'DK Dental Clinic banner signage',
    objectPositionClass: 'object-center',
  },
  {
    id: 'gal-logo',
    title: 'Official Clinic Identity',
    caption: 'DK Dental Clinic & Oral Cancer Screening Centre — Mohaddipur, Gorakhpur.',
    category: 'Brand',
    src: assetPath('image_481b6947.png'),
    alt: 'DK Dental Clinic and Oral Cancer Screening Centre official logo',
    objectPositionClass: 'object-center',
  },
  {
    id: 'gal-care-overview',
    title: 'Comprehensive Care Pillars',
    caption: 'Painless procedures, fillings, cosmetic dentistry, emergency relief & oral screening.',
    category: 'Technology',
    src: assetPath('image_41d27650.png'),
    alt: 'DK Dental Clinic comprehensive care overview',
    objectPositionClass: 'object-top',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-oral-cancer-signs',
    title: '5 Early Signs You Should Never Ignore for Oral Cancer Screening',
    category: 'Oral Cancer Awareness',
    readTime: '4 min read',
    publishedDate: 'March 2026',
    excerpt:
      'Persistent mouth ulcers, white or red patches, or painless lumps often go unnoticed. Learn when a 20-minute screening brings real peace of mind.',
    imageSrc: assetPath('image_33e873df.png'),
    imageAlt: 'Oral cancer screening consultation at DK Dental Clinic Gorakhpur',
    objectPositionClass: 'object-[0%_20%]',
    paragraphs: [
      'Oral cancer is most treatable when caught early—yet initial tissue changes inside the cheeks, gums, or tongue rarely cause pain. In Gorakhpur and across Eastern Uttar Pradesh, habits such as tobacco, pan masala, or gutka increase the importance of routine clinical checks.',
      'During a calm, painless visual and soft-tissue examination at DK Dental Clinic, Dr. Rajnish Pandey inspects the lips, palate, tongue edges, and floor of the mouth to identify irritation or precancerous patches before they progress.',
      'Even if you do not use tobacco, sharp broken teeth or ill-fitting dentures can create chronic friction wounds. Having any sore checked after two weeks removes guesswork and protects long-term health.',
    ],
    takeaways: [
      'Get any mouth ulcer checked if it has not healed within 14 days.',
      'Watch for persistent white (leukoplakia) or red patches inside the cheek or tongue.',
      'Schedule a painless screening every 6 to 12 months if you consume tobacco or areca nut.',
    ],
  },
  {
    id: 'blog-single-sitting-rct',
    title: 'What to Expect During a Painless One-Sitting Root Canal (RCT)',
    category: 'Patient Guide',
    readTime: '3 min read',
    publishedDate: 'February 2026',
    excerpt:
      'Worried about root canal discomfort or multiple clinic trips? Here is how modern anesthesia and step-by-step communication make RCT calm and swift.',
    imageSrc: assetPath('image_09b4c96b.png'),
    imageAlt: 'Microscope-assisted root canal precision equipment',
    objectPositionClass: 'object-[22%_68%]',
    paragraphs: [
      'Many patients delay treating a deep toothache because they fear root canal pain. In reality, the discomfort comes from the infection inside the tooth—not the gentle procedure designed to relieve it.',
      'At our Mohaddipur clinic, effective local anesthesia ensures numbness before work begins, while magnification-assisted cleaning removes infected tissue carefully and seals the canal cleanly.',
      'When infection is caught before severe swelling spreads, a one-sitting RCT saves valuable time for working professionals, students, and visitors travelling home to Gorakhpur.',
    ],
    takeaways: [
      'Local anesthesia keeps the treatment area comfortably numb throughout.',
      'Single-sitting completion is often possible depending on infection severity.',
      'A protective crown may be advised afterward to guard the restored tooth.',
    ],
  },
  {
    id: 'blog-cavity-fillings',
    title: 'Tooth-Coloured Fillings: Protecting Natural Teeth Early',
    category: 'Preventive Care',
    readTime: '3 min read',
    publishedDate: 'January 2026',
    excerpt:
      'Small cavities rarely hurt until decay reaches the nerve. Conservative composite fillings blend seamlessly while preserving healthy enamel.',
    imageSrc: assetPath('image_dc6086a8.png'),
    imageAlt: 'Dr. Rajnish Pandey consultation room in Mohaddipur',
    objectPositionClass: 'object-[50%_15%]',
    paragraphs: [
      'Catching a cavity early is the simplest way to avoid root canal treatment or extraction later. Modern tooth-coloured composite fillings bond directly to enamel, meaning less healthy tooth structure needs to be trimmed.',
      'During your visit, we shade-match the composite resin carefully so restorations on both front and back teeth look natural when you smile or speak.',
      'Paired with twice-daily brushing, interdental cleaning, and honest check-ups, composite restorations offer durable protection at transparent, pocket-friendly pricing.',
    ],
    takeaways: [
      'Sensitivity to cold water or sweets is often an early sign of enamel decay.',
      'Composite restorations set immediately under a gentle curing light.',
      'Honest advice means only genuinely affected teeth are recommended for filling.',
    ],
  },
];

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: 'faq-best-dentist',
    question: 'Who is the best dentist in Gorakhpur for dental implants and oral screening?',
    answer:
      'Dr. Rajnish Pandey at DK Dental Clinic and Oral Cancer Screening Centre in Mohaddipur is trusted by 156+ Google reviewers (4.9 ★) for gentle care, transparent diagnosis, painless procedures, tooth restorations, and structured early oral cancer screening.',
  },
  {
    id: 'faq-cost',
    question: 'How much does dental treatment or oral cancer screening cost in Gorakhpur?',
    answer:
      'Patients consistently praise our clinic for pocket-friendly, transparent pricing without unnecessary charges. Consultation, screening, filling, RCT, and extraction estimates are clearly explained before any procedure begins, and we accept Google Pay and NFC mobile payments.',
  },
  {
    id: 'faq-rct-smile',
    question: 'Do you offer root canal treatment, teeth whitening, and smile makeover?',
    answer:
      'Yes. We perform painless root canal treatments (including one-sitting RCT when clinically suitable), tooth-coloured cavity fillings, front-tooth gap closure, cosmetic dentistry, and brightening tailored to your natural smile.',
  },
  {
    id: 'faq-pediatric',
    question: 'Is there a pediatric or kids dentist at your Gorakhpur clinic?',
    answer:
      'Yes, families visit us across generations for gentle children’s check-ups, cavity fillings, and preventive brushing guidance in a calm, reassuring environment designed to put young patients at ease.',
  },
  {
    id: 'faq-areas',
    question: 'Which areas in Gorakhpur do you serve near Mohaddipur?',
    answer:
      'Located centrally in Mohaddipur (Kanchanpur Tower), we regularly welcome patients from Golghar, Civil Lines, Betiahata, Basharatpur, Kunraghat, AIIMS Road, Rapti Nagar, and visitors travelling home to Gorakhpur.',
  },
  {
    id: 'faq-emergency',
    question: 'Do you provide emergency dental services and painless tooth extraction?',
    answer:
      'Yes. We offer priority same-day emergency dental relief for severe toothaches, oral mucosal wounds, swelling, broken teeth, and smooth, painless tooth extractions. Call 094511 69888 ahead so our desk can prepare for you.',
  },
  {
    id: 'faq-location',
    question: 'Where is Kanchanpur Tower near Chawla Restaurant located?',
    answer:
      'Find us at Shop No. 19, Kanchanpur Tower, near Chawla Restaurant & Party Hall, Mohaddipur, Gorakhpur, Uttar Pradesh 273009 (Plus Code: PCX2+XW). The entrance and seating are wheelchair accessible.',
  },
  {
    id: 'faq-timings',
    question: 'What are your clinic timings and how do I book an appointment?',
    answer:
      'We are open until 8 PM (hours may vary on holidays such as Hazarat Ali’s Birthday). Appointments are recommended—click “Book Appointment” to request a morning, afternoon, evening, or urgent slot, or call 094511 69888 directly.',
  },
];
