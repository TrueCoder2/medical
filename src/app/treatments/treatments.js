/**
 * Each treatment has its own page at /treatments/<slug>, a card on the Treatments page and a sitemap entry.
 * Wording shared by all these pages is in [slug]/page.jsx.
 */

/** Also shown in the Home page cards, the footer and the appointment form. */
export const mainTreatments = [
  {
    slug: 'skin-and-hair',
    title: 'Skin and Hair',
    image: { src: '/photos/treatments/skin-and-hair.webp', alt: 'Illustration of a doctor examining a cross-section of skin and hair' },
    summary: 'Consultation for itching, breakouts, dry patches, dandruff and hair fall.',
    intro:
      'Itching, breakouts and hair fall can disturb your sleep and your confidence. At the consultation, the doctor will want to know when the problem started, what makes it better or worse, and what you have already tried.',
    reasons: ['Dry, itchy or irritated skin', 'Acne and frequent breakouts', 'Dandruff and an itchy scalp', 'Hair fall that has you concerned'],
    ask: 'Expect questions about your soaps, cosmetics, hair products, diet, stress and family history. The doctor will also look at the affected area.',
    urgent: ['A rash with fever, swelling of the face or trouble breathing', 'Skin that is spreading red, hot, very painful or leaking pus', 'A mole that changes in size, shape or colour'],
  },
  {
    slug: 'allergy-and-respiratory',
    title: 'Allergy and Respiratory',
    image: { src: '/photos/treatments/allergy-and-respiratory.webp', alt: 'Illustration of a doctor with a lung chart, an inhaler and pollen' },
    summary: 'Support for seasonal sneezing, a blocked nose and recurring coughs and colds.',
    intro:
      'If you sneeze every winter or catch one cold after another, there may be a trigger at home, at work or in the season. We help you look for it, and talk about support that fits with the care you already have.',
    reasons: ['Seasonal sneezing and watery eyes', 'A blocked or runny nose', 'Coughs and colds that keep returning', 'Sensitivity to dust or pollen'],
    ask: 'Tell us which seasons are worst, and about dust, pets and smoke around you. Bring the names of any inhalers or allergy medicines you use, and keep using them as prescribed.',
    urgent: ['Trouble breathing, or being too breathless to speak', 'Blue or grey lips, or chest pain', 'Swelling of the lips, tongue or throat'],
  },
  {
    slug: 'digestive-health',
    title: 'Digestive Health',
    image: { src: '/photos/treatments/digestive-health.webp', alt: 'Illustration of a doctor pointing to the stomach and intestines' },
    summary: 'Consultation for acidity, bloating, irregular bowel habits and general discomfort.',
    intro:
      'Acidity and bloating are closely linked to what you eat, when you eat, how you sleep and how stressed you are. Your doctor will go through these with you and suggest small changes you can keep up, alongside your plan.',
    reasons: ['Acidity and heartburn', 'Bloating and gas', 'Constipation or irregular bowel habits', 'Discomfort after meals'],
    ask: 'We will ask about meal times, foods that do not suit you, water intake and stress. Bring any past tests or scans.',
    urgent: ['Blood in vomit or stool, or black stools', 'Severe or sudden stomach pain', 'Weight loss you cannot explain, or trouble swallowing'],
  },
  {
    slug: 'womens-health',
    title: 'Women’s Health',
    image: { src: '/photos/treatments/womens-health.webp', alt: 'Illustration of a doctor talking with a woman patient' },
    summary: 'A private space to discuss period, hormonal and menopause-related concerns.',
    intro:
      'Many women put off asking about period pain, changing cycles or menopause. You can talk to us in private and take your time. If you need a gynaecologist or a test, we will tell you.',
    reasons: ['Painful or irregular periods', 'Discomfort before periods', 'Changes around menopause', 'Tiredness and low energy'],
    ask: 'The doctor will ask about your cycle, past pregnancies, current medicines and reports. Tell us if you are pregnant, trying to conceive or breastfeeding.',
    urgent: ['Very heavy bleeding, or bleeding during pregnancy', 'Severe lower stomach pain, fever or fainting', 'Bleeding after menopause'],
  },
  {
    slug: 'child-health',
    title: 'Child Health',
    image: { src: '/photos/treatments/child-health.webp', alt: 'Illustration of a doctor with a mother and a smiling child' },
    summary: 'Consultations for common childhood concerns, with time for both parent and child.',
    intro:
      'Children cannot always explain what feels wrong, so we talk to both the parent and the child. We work alongside your paediatrician. Our care does not replace vaccinations or routine check-ups.',
    reasons: ['Frequent coughs and colds', 'Poor appetite or fussy eating', 'Mild tummy upsets', 'Disturbed sleep'],
    ask: 'We will ask how your child is growing, eating, sleeping and doing at school, and about vaccinations. Please bring your child’s health card and any recent reports.',
    urgent: ['Fever in a baby under three months', 'Fast or difficult breathing, a fit or unusual drowsiness', 'Signs of dehydration, such as very little urine'],
  },
  {
    slug: 'joint-and-muscle-pain',
    title: 'Joint and Muscle Pain',
    image: { src: '/photos/treatments/joint-and-muscle-pain.webp', alt: 'Illustration of a doctor beside a knee joint and muscles' },
    summary: 'Support for stiffness, back and neck ache, and pain that makes it hard to move.',
    intro:
      'Constant aches can make even simple work tiring. We ask how you move, work, rest and exercise, then discuss supportive care alongside physiotherapy or any treatment you already have.',
    reasons: ['Knee, shoulder or hip stiffness', 'Back and neck ache', 'Muscle soreness that lingers', 'Discomfort after long hours of sitting'],
    ask: 'Tell us about past injuries, how you sit at work, how active you are and how you sleep. Bring any X-rays or scans, and the names of pain medicines you take.',
    urgent: ['Pain after a fall or accident, or a joint that will not bear weight', 'A hot, swollen joint with fever', 'Numbness, new weakness, or loss of bladder or bowel control'],
  },
];

/** Shown on the Treatments page only. Each one also has its own page. */
const moreTreatments = [
  {
    slug: 'knee-pain',
    title: 'Knee Pain',
    image: { src: '/photos/treatments/knee-pain.webp', alt: 'Illustration of a sore knee joint and a man holding his knee' },
    summary: 'Consultation for knee ache, stiffness, and trouble with stairs or long walks.',
    intro:
      'Knee pain can come from daily strain, an old injury or changes in the joint with age. The doctor will check how you walk, sit and climb stairs, and discuss supportive care alongside any physiotherapy or treatment you already have.',
    reasons: ['Pain while climbing stairs or squatting', 'Morning stiffness in the knee', 'Mild swelling after activity', 'Ache after long standing or walking'],
    ask: 'Expect questions about past injuries, body weight, activity and footwear. Bring any X-rays or scans, and the names of pain medicines you take.',
    urgent: ['Pain after a fall, or a knee that will not bear weight', 'A hot, red and swollen knee with fever', 'Sudden swelling or pain in the calf, or trouble breathing'],
  },
  {
    slug: 'kidney-stones',
    title: 'Kidney Stones',
    image: { src: '/photos/treatments/kidney-stones.webp', alt: 'Illustration of a kidney with stones and the position of the kidneys in the body' },
    summary: 'Guidance on diet, water intake and follow-up if you have a history of kidney stones.',
    intro:
      'Kidney stones need a proper diagnosis first, because the size and position of a stone decide what kind of care is safe. We go through your reports, diet and water intake, and refer you to a urologist when you need one.',
    reasons: ['A small stone found on a scan', 'Stones that have come back before', 'Questions about diet and water intake', 'Support alongside your urologist’s advice'],
    ask: 'Please bring your ultrasound or CT report and your urine and blood tests. We will also ask about past stones, diet, water intake and current medicines.',
    urgent: ['Severe pain in the back or side, or pain with vomiting', 'Fever or shivering with back or side pain', 'Blood in urine, or being unable to pass urine'],
  },
  {
    slug: 'alcohol-de-addiction',
    title: 'Alcohol De-addiction',
    image: { src: '/photos/treatments/alcohol-de-addiction.webp', alt: 'Illustration of a person walking from dark bottles towards a sunrise' },
    summary: 'A private talk, without judgement, for people who want to drink less and for their families.',
    intro:
      'Asking for help with alcohol takes courage, and nobody here will judge you for it. We involve your family only if you want us to, and help you find the right mix of medical care, counselling and support.',
    reasons: ['Wanting to cut down but finding it hard', 'Drinking that affects work, sleep or family', 'Strong urges to drink', 'Family members looking for guidance'],
    ask: 'We will ask how much and how often you drink, whether you have tried to stop before, and about your sleep, mood and other medicines. Do not stop heavy daily drinking suddenly without medical supervision, as withdrawal can be dangerous.',
    urgent: ['Shaking, confusion, a fit or seeing things after stopping alcohol', 'Vomiting blood, or being very hard to wake', 'Thoughts of harming yourself or someone else'],
  },
  {
    slug: 'sexual-health',
    title: 'Sexual Health',
    image: { src: '/photos/treatments/sexual-health.webp', alt: 'Illustration of a couple surrounded by health symbols' },
    summary: 'Private consultations about sexual health concerns, for men and women.',
    intro:
      'Sexual health concerns are common, and they can be linked to stress, sleep, hormones or other conditions. You can speak openly with our doctor in private. If you need a test or a specialist, we will tell you.',
    reasons: ['Changes in desire or performance', 'Discomfort or pain during intimacy', 'Stress or anxiety about sexual health', 'Questions you have not felt able to ask'],
    ask: 'The doctor will ask about your general health, stress, sleep, relationship concerns and current medicines. You only need to share what you are comfortable with.',
    urgent: ['Sudden, severe pain in the testicles or lower stomach', 'An erection that lasts more than four hours', 'Possible exposure to HIV, or sexual assault: go to a hospital at once, as early care matters'],
  },
  {
    slug: 'pimples-acne',
    title: 'Pimples / Acne',
    image: { src: '/photos/treatments/pimples-acne.webp', alt: 'Illustration of a face with pimples and a cross-section of the skin' },
    summary: 'Consultation for pimples, oily skin, blackheads and marks left by acne.',
    intro:
      'Teenagers and adults both get acne. We ask about your skin, daily routine, hormones and diet to see what may be setting it off. Skin takes time to settle, and we will be realistic with you about that.',
    reasons: ['Pimples on the face, back or chest', 'Oily skin and blackheads', 'Breakouts around periods', 'Marks left behind by old pimples'],
    ask: 'Tell us which skincare and cosmetics you use, and about your diet, stress, periods and family history. Bring the names of any creams or medicines you have tried.',
    urgent: ['Large, very painful lumps with fever', 'Skin around the eyes that is red, swollen and painful', 'Swelling of the face or trouble breathing after using a product'],
  },
  {
    slug: 'melasma-pigmentation',
    title: 'Melasma / Pigmentation',
    image: { src: '/photos/treatments/melasma-pigmentation.webp', alt: 'Illustration of a face with brown patches and the effect of sunlight on skin' },
    summary: 'Consultation for dark patches, uneven skin tone and marks linked to sun exposure.',
    intro:
      'Sunlight, hormones, pregnancy and skin products can all be linked to dark patches. We try to find out what is behind yours and talk about sun protection. Changes in skin tone are usually slow, and we will be honest about that.',
    reasons: ['Brown patches on the cheeks, forehead or upper lip', 'Uneven skin tone', 'Patches that darken in the sun', 'Dark marks after pimples or a rash'],
    ask: 'Expect questions about sun exposure, pregnancy, hormonal medicines, skincare products and family history.',
    urgent: ['A mole or dark spot that changes in size, shape or colour', 'A spot that bleeds or does not heal', 'Darkening skin with weakness, dizziness or weight loss'],
  },
  {
    slug: 'diabetes',
    title: 'Diabetes',
    image: { src: '/photos/treatments/diabetes.webp', alt: 'Illustration of a blood sugar meter, healthy food, a walking shoe and an insulin pen' },
    summary: 'Guidance on food, routine and follow-up, alongside your diabetes treatment.',
    intro:
      'Living with diabetes means many small decisions every day. We talk through your food, activity, sleep and sugar readings, and work alongside the doctor who manages your diabetes. Keep taking your insulin or tablets as prescribed.',
    reasons: ['Questions about food and daily routine', 'Tiredness or tingling that worries you', 'A recent diabetes or pre-diabetes diagnosis', 'Help with understanding your sugar reports'],
    ask: 'Please bring your fasting sugar and HbA1c reports. We will ask about your medicines or insulin, diet and activity, and your eye, foot and kidney check-ups.',
    urgent: ['Very high sugar with vomiting, fast breathing or drowsiness', 'Low sugar with sweating, shaking, confusion or fainting', 'A foot wound that is spreading, smelling or turning black'],
  },
  {
    slug: 'pcod',
    title: 'PCOD (Polycystic Ovarian Care)',
    image: { src: '/photos/treatments/pcod.webp', alt: 'Illustration of a consultation about ovarian health, with healthy food and yoga' },
    summary: 'Consultation for irregular periods, acne, unwanted hair growth and weight changes linked to PCOD.',
    intro:
      'PCOD affects each woman differently. The doctor will ask about your cycle, weight, skin, sleep and stress together, and we work alongside your gynaecologist when you need tests or other treatment.',
    reasons: ['Irregular or missed periods', 'Acne or extra facial hair', 'Weight gain that is hard to manage', 'Questions after a PCOD diagnosis'],
    ask: 'We will ask about your cycle, weight changes and family history. Bring your ultrasound and hormone reports, and tell us if you are pregnant or trying to conceive.',
    urgent: ['Very heavy bleeding, or bleeding during pregnancy', 'Sudden, severe lower stomach pain', 'Fainting, or fever with stomach pain'],
  },
  {
    slug: 'cholesterol-blood-test',
    title: 'Cholesterol / Blood Test',
    image: { src: '/photos/treatments/cholesterol-blood-test.webp', alt: 'Illustration of a blood sample tube and a heart under the words Understanding your cholesterol' },
    summary: 'Help with reading your cholesterol and blood reports, and what to do next.',
    intro:
      'A blood report full of numbers can be confusing. We go through your cholesterol and other results with you in simple words, and talk about food, activity and when to see a specialist. Keep taking your heart or cholesterol medicines as prescribed.',
    reasons: ['High cholesterol on a recent report', 'A family history of heart disease', 'Questions about food and exercise', 'Reports you would like explained'],
    ask: 'Please bring your recent blood reports. We will ask about your blood pressure, diet, activity, smoking, family history and current medicines.',
    urgent: ['Chest pain or pressure, or pain spreading to the arm or jaw', 'Sudden weakness on one side, a drooping face or slurred speech', 'Sudden trouble breathing or fainting'],
  },
];

/** Every treatment, in the order shown on the Treatments page. */
export const treatments = [...mainTreatments, ...moreTreatments];
