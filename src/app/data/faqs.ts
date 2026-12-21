export type VisitFaq = {
  question: string;
  answer: string;
};

export type PageFaq = {
  q: string;
  a: string;
  cta?: { label: string; href: string };
  hotels?: { name: string; phone: string }[];
};

export const visitFaqs: VisitFaq[] = [
  {
    question: "Where is the Carolina Horse Park located?",
    answer:
      "The Carolina Horse Park is in Raeford, North Carolina, in the heart of the Sandhills equestrian community. The Park is convenient to Southern Pines, Pinehurst, Aberdeen, Fayetteville, and surrounding areas.",
  },
  {
    question: "What types of events are held at the Carolina Horse Park?",
    answer:
      "The Carolina Horse Park hosts a wide variety of equestrian competitions and activities throughout the year, including eventing, hunter/jumper shows, dressage, combined driving, schooling opportunities, clinics, and other special events. Visit our Events Calendar for upcoming dates and details.",
  },
  {
    question: "Does the Carolina Horse Park host non-equestrian events?",
    answer:
      "Yes! While the Carolina Horse Park is best known as an equestrian venue, our 315-acre property can also accommodate a variety of non-equestrian events and activities. From community gatherings and fundraisers to private events and other special occasions, the Park offers a unique and scenic setting. Contact us to discuss your event and learn more about available spaces and options.",
  },
  {
    question: "Are spectators welcome at Carolina Horse Park events?",
    answer:
      "Yes! Spectators are welcome at every event held at the Park. Admission policies, schedules, parking information, food options, and other details may vary by event, so we recommend checking the individual event page before your visit.",
  },
  {
    question: "Can I bring my dog to the Carolina Horse Park?",
    answer:
      "Dogs are welcome at many Carolina Horse Park events but must be kept on a leash and under control at all times.",
  },
  {
    question: "How can I compete at the Carolina Horse Park?",
    answer:
      "Entry and registration information varies by competition. Visit our Events Calendar and select the event you are interested in for entry information, closing dates, schedules, stabling details, and other competitor information.",
  },
  {
    question: "How can I volunteer at the Carolina Horse Park?",
    answer:
      "Volunteers are an important part of the Carolina Horse Park! Opportunities are available throughout the year and no previous equestrian experience is required for many positions. Visit our Volunteer page to learn more and sign up.",
  },
  {
    question: "How can I support the Carolina Horse Park?",
    answer:
      "As a nonprofit organization, the Carolina Horse Park relies on the generosity of donors, sponsors, volunteers, competitors, and friends of the Park. You can support the Park by making a donation, becoming a sponsor, volunteering, or participating in one of our fundraising programs.",
  },
  {
    question: "Can businesses sponsor events at the Carolina Horse Park?",
    answer:
      "Yes! The Carolina Horse Park offers year-round sponsorship and partnership opportunities, as well as opportunities connected to specific competitions and programs, including the Carolina International CCI & Horse Trials and the War Horse Event Series. Partnerships can be customized to meet a company’s marketing, hospitality, community engagement, and budget goals.",
  },
];

export const contactFaqs: PageFaq[] = [
  {
    q: "Does CHP have horses to ride or offer lessons?",
    a: "CHP does not have horses to ride or offer lessons. In fact, unless there is a competition or schooling day underway, there are generally no horses on the premises. We are strictly an events and competition facility.",
  },
  {
    q: "How can I volunteer at the park?",
    a: "Volunteering with us gives you a unique opportunity to immerse yourself in the vibrant world of equestrian sports. We welcome anyone with a desire to lend a helping hand. We'll be happy to provide training and support to make your experience rewarding.",
    cta: { label: "Learn More About Volunteering", href: "/support" },
  },
  {
    q: "Are the trails at CHP open to the public?",
    a: "Generally, our trails are open to public use on specific days or as scheduled for walking, biking, and running. Please contact the Park if interested at 910-875-2074.",
  },
  {
    q: "Are pets allowed on the premises?",
    a: "We love our furry friends! For the safety of all participants and animals at our events, pets must be leashed at all times, up to date on vaccines and must maintain good behavior. We appreciate your understanding in this matter.",
  },
  {
    q: "Where can I find information on how to rent the Carolina Horse Park facility?",
    a: "For information about renting the Carolina Horse Park facility, please visit our Vendor Information page.",
    cta: { label: "Vendor Information", href: "/vendors" },
  },
  {
    q: "Is the Carolina Horse Park a State Agency?",
    a: "No, the Park is owned by the Carolina Horse Park Foundation, a private, not-for-profit 501(c)(3) organization. All donations are tax-deductible.",
  },
  {
    q: "Can I stable my horses overnight at CHP?",
    a: "The events that take place at the Park take precedence over everything else, and all horses stabled here have been registered and approved. However, occasionally special overnight stabling not in conjunction with an event might be possible. To inquire, please contact the CHP office at 910-875-2074.",
  },
  {
    q: "Are there restrooms and showers available?",
    a: "Restrooms are conveniently located centrally in the Park to ensure our guests' comfort during their visit. Showers are available to RV/Camper guests and are located in the CHP Tower. We strive to maintain clean and accessible facilities for our guests and competitors.",
  },
  {
    q: "How can I get a copy of the CHP events schedule?",
    a: "Our events calendar is kept up to date via our Calendar page.",
    cta: { label: "View the Calendar", href: "/events" },
  },
  {
    q: "Does CHP have a hotel partner?",
    a: "Yes, CHP does have partnerships with several accommodation options in the area.",
    hotels: [
      { name: "Hampton Inn & Suites by Hilton", phone: "910.693.4330" },
      { name: "TownePlace Suites by Marriott", phone: "910.246.5080" },
      { name: "Carolina Pine Inn", phone: "(910) 969-1080" },
      { name: "MTRV Rentals", phone: "(910) 299-2902" },
      { name: "Idlewild Farm Stays", phone: "Text (201) 317-9774" },
      { name: "Microtel by Wyndham", phone: "(910) 684-4207" },
    ],
  },
];

export const competitorFaqs: PageFaq[] = [
  { q: "When does stabling open for reservations?", a: "Stabling reservations open 8 weeks before each event. You'll receive an email notification when booking opens for events you're entered in." },
  { q: "What documents do I need to compete?", a: "All horses must have a current Coggins (within 12 months). Riders must hold a current USEF or USEA membership for rated competitions." },
  { q: "Is there hook-up available for living quarters trailers?", a: "Yes — electric hook-up is available for LQ trailers at an additional nightly fee. Water is available throughout the grounds." },
  { q: "Where do horse trailers enter the property?", a: "All horse trailers must use the Calloway Road entrance. Please do not use the Montrose Road main entrance with trailers." },
];

export const volunteerFaqs: PageFaq[] = [
  { q: "Do I need prior experience with horses?", a: "No prior experience is needed for most roles. Training is provided before your first event, and new volunteers are often paired with an experienced volunteer mentor to learn the ropes." },
  { q: "How long is a volunteer shift?", a: "We offer both full-day and half-day shifts. Half-days split into AM and PM, with exact hours determined by the volunteer coordinator based on event scheduling." },
  { q: "Is the work physically demanding?", a: "Volunteering is primarily outdoor work involving standing and walking. Some roles may include horse handling. We have positions suitable for a range of physical abilities — just let us know your preferences when you sign up." },
  { q: "What happens if it rains?", a: "Check the CHP website and social media for weather updates. Safety is always the priority — events may be modified or delayed, and volunteers will be notified of any changes as early as possible." },
  { q: "Can I bring my dog?", a: "Yes! Well-behaved, leashed, and vaccinated pets are welcome at most events. Please clean up after your pet and keep them away from the competition areas." },
  { q: "Where do I park?", a: "Ample parking is available on-site. Follow the signage upon arrival, or check the event-day volunteer briefing email for specific parking instructions." },
  { q: "How do Park Points vouchers work?", a: "You earn a voucher after each shift — $30 for a full day, $15 for a half day. Vouchers can be applied toward entry fees, memberships, schooling days, or volunteer merchandise. Vouchers are valid for one year from the date issued — check your expiration date." },
  { q: "How do I sign up?", a: "Register through eventingvolunteers.com and search for Carolina Horse Park (venue #77). Once registered you can browse open shifts for each upcoming event and sign up for the roles that interest you." },
];

export function pageFaqAnswer(faq: PageFaq): string {
  if (!faq.hotels?.length) return faq.a;
  const hotels = faq.hotels.map((hotel) => `${hotel.name}: ${hotel.phone}`).join(". ");
  return `${faq.a} ${hotels}.`;
}
