export interface EventSeriesSponsor {
  name: string;
  website?: string;
  logoScale?: number;
}

export interface EventOrganizer {
  name: string;
  website?: string;
  email?: string;
  phone?: string;
}

export interface EventVenue {
  name: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  phone?: string;
  website?: string;
}

export interface EventContact {
  name: string;
  email?: string;
  phone?: string;
  mailingAddress?: string;
}

export interface EventCharitableFeature {
  title: string;
  description: string;
  detailsLink?: { label: string; href: string };
}

export interface EventSpectatorOffer {
  name?: string;
  price: number;
  url?: string;
}

export interface CompetitorEvent {
  id: number;
  slug: string;
  series: string;
  name: string;
  date: string;
  startDate?: string;
  endDate?: string;
  description: string;
  accentColor: string;
  entryLink?: string | null;
  entryFormDownload?: string;
  onlineEntryFormLink?: string;
  eventEntriesInformationLink?: string;
  entryOpenDate?: string;
  entryCloseDate?: string;
  rvLink?: string;
  stablingEmail?: string;
  prizeListLink?: string;
  schoolingFormLink?: string | null;
  cancelled?: boolean;
  category: string;
  location: string;
  rating?: string;
  spots?: number;
  totalSpots?: number;
  featured?: boolean;
  tags?: string[];
  eventWebsite?: string;
  organizer?: EventOrganizer;
  manager?: EventContact;
  secretary?: EventContact;
  contact?: Partial<EventContact>;
  officialPhotographer?: { label: string; name: string; website: string };
  venue?: EventVenue;
  additionalInfo?: string;
  seriesSponsors?: EventSeriesSponsor[];
  seriesSponsorsTitle?: string;
  charitableFeature?: EventCharitableFeature;
  detailsComingSoon?: boolean;
  imageFit?: "cover" | "contain";
  unlisted?: boolean;
  spectatorOffers?: EventSpectatorOffer[];
}

// Local publishing only: these records do not depend on the untested CRM feed.
const upcoming2027Defaults = {
  location: "Carolina Horse Park",
  detailsComingSoon: true,
  imageFit: "contain" as const,
  rating: "Event Details Coming Soon",
  venue: {
    name: "Carolina Horse Park",
    address: "2814 Montrose Road, Raeford, NC 28376",
    phone: "910-875-2074",
    website: "https://carolinahorsepark.com",
  },
};

const pipeOpenerEntryDetails = {
  detailsComingSoon: false,
  entryFormDownload: "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/2027-Pipe-Opener-Entry-Form-2.docx",
  officialPhotographer: {
    label: "Pipe Opener I and II Official Photographer",
    name: "High Time Photography",
    website: "https://www.hightimephotos.com/Site-Customization/Home-Page",
  },
  contact: {
    name: "Sarah Thomas",
    email: "secretary@carolinahorsepark.com",
    phone: "(919) 414-4492",
    mailingAddress: "6300 Ashemont Rd. Aberdeen, NC 28315",
  },
  description: "Start the season with a schooling day at Carolina Horse Park. Ride a Combined Test ($110), which pairs dressage with show jumping and offers divisions from Green as Grass through Advanced, or enter a standalone Dressage Test of Choice ($60). Request additional unjudged jumper rounds on the entry form for $25 per round. Start times will be posted the Wednesday before the event, and ASTM-approved helmets are required.",
  additionalInfo: "Use one form per horse and select the date you’re entering. Include payment, a Carolina Horse Park release, and a current negative Coggins test (within 12 months). Complete entries are accepted first come, first served and must reach the secretary by closing day. For entry questions, contact secretary@carolinahorsepark.com.",
};

export const competitorEvents: CompetitorEvent[] = [
  {
    ...upcoming2027Defaults,
    ...pipeOpenerEntryDetails,
    id: 22,
    slug: "pipe-opener-1-2027",
    series: "Pipe Opener",
    name: "Pipe Opener I",
    description: `${pipeOpenerEntryDetails.description} Ribbons will be awarded first through third place.`,
    rating: "Schooling Day · Combined Tests & Dressage",
    date: "January 16, 2027",
    startDate: "January 16, 2027",
    endDate: "January 16, 2027",
    entryOpenDate: "December 12, 2026",
    entryCloseDate: "Tuesday, January 12, 2027",
    eventEntriesInformationLink: "https://evententries.com/#ShowMzMwNA==",
    accentColor: "#4a7c59",
    category: "Eventing",
    tags: ["Schooling Day", "Combined Tests", "Dressage", "Show Jumping", "Coat Drive"],
    charitableFeature: {
      title: "Charitable Coat Drive",
      detailsLink: { label: "Charitable Coat Drive Details", href: "/downloads/pipe-opener-coat-drive.png" },
      description: "Join us in giving back during Pipe Opener I. Bring a coat to donate and help provide warmth to a neighbor in need this winter.",
    },
  },
  {
    ...upcoming2027Defaults,
    ...pipeOpenerEntryDetails,
    id: 23,
    slug: "pipe-opener-2-2027",
    series: "Pipe Opener",
    name: "Pipe Opener II",
    rating: "Schooling Day · Combined Tests & Dressage",
    date: "February 13, 2027",
    startDate: "February 13, 2027",
    endDate: "February 13, 2027",
    entryCloseDate: "February 11, 2027",
    accentColor: "#4a7c59",
    category: "Eventing",
    tags: ["Schooling Day", "Combined Tests", "Dressage", "Show Jumping"],
  },
  {
    ...upcoming2027Defaults,
    id: 24,
    slug: "moore-county-kennel-club-dog-show-2027",
    series: "Canine Events",
    name: "Moore County Kennel Club Dog Show",
    date: "February 26–28, 2027",
    startDate: "February 26, 2027",
    endDate: "February 28, 2027",
    description: "The Moore County Kennel Club Dog Show comes to Carolina Horse Park February 26–28, 2027. Event Details Coming Soon.",
    accentColor: "#4a7c59",
    category: "Non-Equestrian",
    tags: ["Canine", "Dog Show"],
  },
  {
    ...upcoming2027Defaults,
    id: 25,
    slug: "southern-pines-horse-trials-2027",
    series: "Recognized Eventing",
    name: "Southern Pines Horse Trials",
    date: "March 6–7, 2027",
    startDate: "March 6, 2027",
    endDate: "March 7, 2027",
    description: "Join us at Carolina Horse Park for Southern Pines Horse Trials on March 6–7, 2027. Event Details Coming Soon.",
    accentColor: "#4a7c59",
    category: "Eventing",
    tags: ["Horse Trials"],
  },
  {
    ...upcoming2027Defaults,
    id: 26,
    slug: "chili-cookoff-5k-2027",
    series: "Community Events",
    name: "5K Fun Run",
    date: "March 13, 2027",
    startDate: "March 13, 2027",
    endDate: "March 13, 2027",
    description: "Save the date for the 5K Fun Run at Carolina Horse Park on March 13, 2027. Event Details Coming Soon.",
    accentColor: "#4a7c59",
    category: "Non-Equestrian",
    tags: ["Community", "5K", "Run/Walk"],
  },
  {
    ...upcoming2027Defaults,
    id: 27,
    slug: "march-madness-dressage-show-2027",
    series: "Dressage at the Park",
    name: "March Madness Dressage Show",
    date: "March 13–14, 2027",
    startDate: "March 13, 2027",
    endDate: "March 14, 2027",
    description: "March Madness Dressage Show takes place at Carolina Horse Park March 13–14, 2027. Event Details Coming Soon.",
    accentColor: "#8B6BAE",
    category: "Dressage",
    tags: ["Dressage"],
  },
  {
    ...upcoming2027Defaults,
    id: 28,
    slug: "carolina-international-2027",
    series: "Carolina International",
    name: "Carolina International",
    date: "March 18–21, 2027",
    startDate: "March 18, 2027",
    endDate: "March 21, 2027",
    description: "Carolina International returns to Carolina Horse Park March 18–21, 2027. Event Details Coming Soon.",
    accentColor: "#4a7c59",
    category: "Eventing",
    tags: ["International Eventing"],
    eventWebsite: "/events/carolina-international",
  },
  {
    ...upcoming2027Defaults,
    id: 29,
    slug: "satp-early-spring-show-2027",
    series: "Sedgefield at the Park",
    name: "SATP Early Spring Show",
    date: "March 26–27, 2027",
    startDate: "March 26, 2027",
    endDate: "March 27, 2027",
    description: "Join us at Carolina Horse Park for SATP Early Spring Show on March 26–27, 2027. Event Details Coming Soon.",
    accentColor: "#4a7c59",
    category: "Hunter/Jumper",
    tags: ["Hunter/Jumper", "Sedgefield at the Park"],
    unlisted: true,
  },
  {
    id: 4,
    slug: "sedgefield-a",
    series: "Sedgefield at the Park",
    name: "Sedgefield At The Park 'A'",
    date: "August 27 – August 30",
    startDate: "August 27, 2026",
    endDate: "August 30, 2026",
    description: "Join us August 27–30 at Carolina Horse Park for one of the premier hunter/jumper competitions in the region, a USEF National 'A' Show recognized by NCHJA, SCHJA, and VHSA. Exceptional footing, beautiful facilities, and the welcoming atmosphere that has become synonymous with Sedgefield at the Park.",
    accentColor: "#4a7c59",
    entryLink: "https://horseshowsonline.com",
    rvLink: "https://www.sedgefieldatthepark.com",
    stablingEmail: "shows@sedgefieldatthepark.com",
    prizeListLink: "https://sedgefieldatthepark.com/prize-lists-documents/",
    category: "Hunter/Jumper",
    location: "Main Arena & Grand Prix Field",
    rating: "'A' Rated USEF/NCHJA",
    spots: 42,
    totalSpots: 60,
    featured: true,
    tags: ["Hunter/Jumper", "USEF National A Show", "NCHJA", "SCHJA", "VHSA", "Sedgefield At The Park"],
    eventWebsite: "https://www.sedgefieldatthepark.com",
    organizer: {
      name: "Sedgefield at the Park",
      website: "https://www.sedgefieldatthepark.com",
      email: "shows@sedgefieldatthepark.com",
      phone: "336-707-2056",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Entries close August 21, 2026. Complete entries online via horseshowsonline.com.\n\nFeatured Classes:\n• $2,500 USHJA National Hunter Derby\n• $1,500 USHJA 2'6\" Junior/Amateur Hunter Derby\n• $1,500 USHJA Pony Hunter Derby\n• $1,000 NAL/WIHS Junior/Amateur Jumper Classic\n• $1,000 NAL/WIHS Adult & Children Hunter Classics",
  },
  {
    id: 5,
    slug: "war-horse-sep",
    series: "War Horse Event Series",
    name: "War Horse Event Series",
    date: "September 4 – September 6",
    startDate: "September 4, 2026",
    endDate: "September 6, 2026",
    description: "Presented by Foundation Equine Clinic. Join us at Carolina Horse Park for the War Horse Event Series — a premier Eventing competition featuring Dressage, Show Jumping, and Cross Country. Open to all levels with full schooling opportunities, live scoring, and a welcoming atmosphere for horse and rider.",
    accentColor: "#688EB4",
    entryLink: "https://evententries.com/#ShowMzE2Ng==",
    rvLink: "mailto:secretary@carolinahorsepark.com",
    stablingEmail: "secretary@carolinahorsepark.com",
    prizeListLink: "#",
    category: "Eventing",
    location: "Cross-Country Course",
    rating: "Premier Schooling Event",
    spots: 30,
    totalSpots: 50,
    featured: true,
    tags: ["USEA", "Show Jumping", "Cross Country", "Dressage", "War Horse Series"],
    eventWebsite: "/events/war-horse",
    organizer: {
      name: "Carolina Horse Park",
      website: "https://carolinahorsepark.com",
      email: "secretary@carolinahorsepark.com",
      phone: "910-875-2074",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Entries Open: July 28 | Entries Close: August 29. Online entry, schooling forms, CHP liability waiver, grounds map, and WHES WhatsApp Group available on the event website. Official Videographer: Equireel | Official Photographer: High Time Photography.",
    seriesSponsorsTitle: "WHES Sponsors",
    seriesSponsors: [
      { name: "Foundation Equine Clinic", website: "https://foundationequineclinic.com" },
      { name: "DMP Equine Insurance" },
      { name: "Visit Pinehurst, Southern Pines, Aberdeen", website: "https://homeofgolf.com" },
      { name: "Cabin Branch Tack Shop" },
      { name: "Southern Pawz Spa & Boutique" },
      { name: "Cargill", website: "https://cargill.com" },
      { name: "Nutrena", website: "https://nutrenaworld.com" },
      { name: "County Saddlery" },
      { name: "Thomas Tire | Commercial & Offroad" },
      { name: "Kent Nutrition", logoScale: 0.7, website: "https://protect.checkpoint.com/v2/r01/___www.kentfeeds.com___.YzJ1OnNhc2luc3RpdHV0ZTpjOm86YjQ3ZDBkODIzZTA2ZjQ2M2ZiZDQ4YmI1MzQxZTliODU6Nzo0ZDI1OmY4YWQ5ZDgwN2I1NGNkNzNjNGI5YzUyOGEzN2ZjNjI0ODY3MWIwN2Y3YTg2ODFiMWFjZjQ0MDBlYmEyMDBiZjI6dDpUOk4" },
      { name: "Yarborough Equine" },
      { name: "Stubben" },
    ],
  },
  {
    id: 6,
    slug: "harvest-moon",
    series: "Dressage at the Park",
    name: "Harvest Moon Dressage / CBLM Championships",
    date: "September 11 – September 13",
    startDate: "September 11, 2026",
    endDate: "September 13, 2026",
    description: "Join us at Carolina Horse Park for the Harvest Moon Dressage and CBLM Championships — a USEF/USDF Level 3 competition hosted by NCDCTA. Featuring premier dressage competition in a welcoming atmosphere with exceptional facilities in the North Carolina Sandhills.",
    accentColor: "#8B6BAE",
    entryLink: "https://ncdcta.org/Harvest-Moon",
    rvLink: "mailto:secretary@carolinahorsepark.com",
    stablingEmail: "secretary@carolinahorsepark.com",
    prizeListLink: "https://ncdcta.org/Harvest-Moon",
    category: "Dressage",
    location: "Dressage Ring A",
    rating: "USEF/USDF Level 3",
    spots: 22,
    totalSpots: 35,
    featured: false,
    tags: ["Dressage", "USEF", "USDF", "NCDCTA", "CBLM Championships"],
    eventWebsite: "https://ncdcta.org/Harvest-Moon",
    organizer: {
      name: "NCDCTA",
      website: "https://www.ncdcta.org",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Visit NCDCTA.org for more information.",
  },
  {
    id: 7,
    slug: "sedgefield-c-sep",
    series: "Sedgefield at the Park",
    name: "Sedgefield At The Park 'C'",
    date: "September 18 – September 20",
    startDate: "September 18, 2026",
    endDate: "September 20, 2026",
    description: "Sedgefield at the Park is a series of 10 NCHJA/SCHJA Hunter/Jumper 'C' horse shows held at Carolina Horse Park, offering a premier show experience in a welcoming atmosphere sanctioned by USEF and USHJA.",
    accentColor: "#4a7c59",
    entryLink: "https://horseshowsonline.com",
    rvLink: "mailto:shows@sedgefieldatthepark.com",
    stablingEmail: "shows@sedgefieldatthepark.com",
    prizeListLink: "https://sedgefieldatthepark.com/prize-lists-documents/",
    category: "Hunter/Jumper",
    location: "Main Arena & Grand Prix Field",
    rating: "'C' Rated NCHJA/SCHJA",
    spots: 20,
    totalSpots: 60,
    featured: false,
    tags: ["Equestrian", "Hunter", "Hunter Jumper", "Jumper", "Sedgefield At The Park", "NCHJA", "SCHJA"],
    eventWebsite: "https://www.sedgefieldatthepark.com",
    organizer: {
      name: "Sedgefield at the Park",
      website: "https://www.sedgefieldatthepark.com",
      email: "shows@sedgefieldatthepark.com",
      phone: "336-707-2056",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Entries are processed via HorseShowsOnline.com. For full details, prize lists, and schedules, visit the official Sedgefield at the Park website.",
  },
  {
    id: 8,
    slug: "nchja-finals",
    series: "NCHJA",
    name: "NCHJA 'C' Finals",
    date: "September 26 – September 27",
    startDate: "September 26, 2026",
    endDate: "September 27, 2026",
    description: "The annual NCHJA 'C' Finals brings together the top hunter and jumper competitors from across North Carolina for championship competition at Carolina Horse Park.",
    accentColor: "#4a7c59",
    entryLink: "https://www.nchja.com",
    rvLink: "mailto:nchjaannualshow@gmail.com",
    stablingEmail: "nchjaannualshow@gmail.com",
    prizeListLink: "https://www.nchja.com",
    category: "Hunter/Jumper",
    location: "Grand Prix Field",
    rating: "'C' Rated Championships",
    spots: 65,
    totalSpots: 80,
    featured: false,
    tags: ["Community", "Equestrian", "Hunter", "Hunter Jumper", "Jumper", "NCHJA", "Championships"],
    eventWebsite: "https://www.nchja.com",
    organizer: {
      name: "NCHJA",
      website: "https://www.nchja.com",
      email: "nchjaannualshow@gmail.com",
      phone: "919-538-4781",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Please view the NCHJA website for more information: www.nchja.com",
  },
  {
    id: 9,
    slug: "war-horse-oct",
    series: "War Horse Event Series",
    name: "War Horse Event Series",
    date: "October 2 – October 4",
    startDate: "October 2, 2026",
    endDate: "October 4, 2026",
    description: "Presented by Foundation Equine Clinic. Join us at Carolina Horse Park for the War Horse Event Series — a premier Eventing competition featuring Dressage, Show Jumping, and Cross Country. Open to all levels with full schooling opportunities, live scoring, and a welcoming atmosphere for horse and rider.",
    accentColor: "#688EB4",
    entryLink: "https://evententries.com/#ShowMzE2Ng==",
    entryOpenDate: "August 25, 2026",
    entryCloseDate: "September 26, 2026",
    rvLink: "mailto:secretary@carolinahorsepark.com",
    stablingEmail: "secretary@carolinahorsepark.com",
    prizeListLink: "#",
    schoolingFormLink: "https://pci.jotform.com/form/260014483672151",
    category: "Eventing",
    location: "Cross-Country Course",
    rating: "Premier Schooling Event",
    spots: 18,
    totalSpots: 50,
    featured: false,
    tags: ["USEA", "Show Jumping", "Cross Country", "Dressage", "War Horse Series"],
    eventWebsite: "/events/war-horse",
    organizer: {
      name: "Carolina Horse Park",
      website: "https://carolinahorsepark.com",
      email: "secretary@carolinahorsepark.com",
      phone: "910-690-4295",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-690-4295",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Entries Open: August 25 | Entries Close: September 26. Official Videographer: Equireel | Official Photographer: High Time Photography.",
    seriesSponsorsTitle: "WHES Sponsors",
    seriesSponsors: [
      { name: "Foundation Equine Clinic", website: "https://foundationequineclinic.com" },
      { name: "DMP Equine Insurance" },
      { name: "Visit Pinehurst, Southern Pines, Aberdeen", website: "https://homeofgolf.com" },
      { name: "Cabin Branch Tack Shop" },
      { name: "Southern Pawz Spa & Boutique" },
      { name: "Cargill", website: "https://cargill.com" },
      { name: "Nutrena", website: "https://nutrenaworld.com" },
      { name: "County Saddlery" },
      { name: "Roasted and Toasted" },
      { name: "Kent Nutrition", logoScale: 0.7, website: "https://www.kentfeeds.com" },
      { name: "Blue Pine" },
      { name: "American Regent" },
      { name: "WHES Community Partner" },
      { name: "Correct Connect" },
      { name: "Schneiders" },
      { name: "Aberdeen Supply Company" },
      { name: "Thomas Tire | Commercial & Offroad" },
      { name: "Setters' Run Farm" },
      { name: "Yarborough Equine" },
      { name: "Stubben" },
      { name: "Lisa Dreher Bell" },
      { name: "Cassidy Sitton" },
    ],
  },
  {
    id: 19,
    slug: "birds-of-prey",
    series: "Community Events",
    name: "Birds of Prey",
    date: "October 10",
    startDate: "2026-10-10",
    endDate: "2026-10-10",
    description: "Hosted by Hawk Manor Falconry and Chip Gentry, this intimate educational program brings you face-to-face with hawks, owls, and vultures. Learn the history of falconry, bird physiology, and the ecological role these remarkable animals play — then hold one for a unique photo opportunity. The event costs $35 per person or $25 for children under 12 per session. Please bring your own lunch. Learn more at hawkmanorfalconry.net.",
    accentColor: "#4a7c59",
    entryLink: "https://pci.jotform.com/form/262654119490157",
    category: "Non-Equestrian",
    tags: ["Falconry", "Education", "Family", "Wildlife"],
    location: "Carolina Horse Park",
    rating: "Education Event",
    featured: true,
    organizer: {
      name: "Hawk Manor Falconry",
      email: "helen@carolinahorsepark.com",
      phone: "910-875-2074",
      website: "https://www.hawkmanorfalconry.net",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road",
      city: "Raeford",
      state: "NC",
      zip: "28376",
      country: "United States",
      phone: "910-875-2074",
    },
    additionalInfo: "Session A: 10:00 AM – 12:00 PM · Session B: 1:00 PM – 3:00 PM. $35 per person · $25 children under 12. Max 25 participants per session. Ages 6 and up. Door sales available. Bring your own lunch. Questions? helen@carolinahorsepark.com",
    spectatorOffers: [
      { name: "Adult", price: 35, url: "https://pci.jotform.com/form/262654119490157" },
      { name: "Child under 12", price: 25, url: "https://pci.jotform.com/form/262654119490157" },
    ],
  },
  {
    id: 20,
    slug: "autumn-leaves-dressage",
    series: "Dressage at the Park",
    name: "Autumn Leaves / 2026 NCDCTA Dressage Championships",
    date: "October 16 – October 18",
    startDate: "2026-10-16",
    endDate: "2026-10-18",
    description: "Join us at Carolina Horse Park for the Autumn Leaves Dressage and 2026 NCDCTA Dressage Championships — a USEF/USDF Level 2 Combined Training and Dressage competition hosted by NCDCTA. Enjoy premier dressage competition set against the beautiful fall foliage of the North Carolina Sandhills.",
    accentColor: "#c9773a",
    entryLink: "https://ncdcta.org",
    stablingEmail: "entries@scriptsrides.com",
    prizeListLink: "https://ncdcta.org",
    category: "Dressage",
    location: "Dressage Ring A",
    rating: "USEF/USDF Level 2",
    featured: false,
    tags: ["Dressage", "Combined Training", "USEF", "USDF", "NCDCTA", "Championships"],
    eventWebsite: "https://ncdcta.org",
    organizer: {
      name: "NCDCTA",
      website: "https://www.ncdcta.org",
    },
    manager: {
      name: "Kevin Bradbury",
    },
    secretary: {
      name: "Suzie Redick",
      email: "entries@scriptsrides.com",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Manager: Kevin Bradbury. Secretary: Suzie Redick — entries@scriptsrides.com. Visit NCDCTA.org for prize lists, entry information, and schedules.",
  },
  {
    id: 15,
    slug: "trooper-trot",
    series: "Community Events",
    name: "Trooper Trot Fun Walk & Dog Walk",
    date: "October 31",
    startDate: "2026-10-31",
    endDate: "2026-10-31",
    description: "Join us at Carolina Horse Park for the Trooper Trot Fun Walk & Dog Walk — a free community event open to all! Walk the trails with your four-legged friends, enjoy a Volunteer Work Morning, and celebrate the day with a Fireman's Cookout and a Wounded Warriors Project Speaker delivering the Trooper Tribute. Benefiting the Wounded Warriors Project, this is a day of community, nature, and stewardship at its finest.",
    accentColor: "#4a7c59",
    entryLink: "https://www.zeffy.com/en-US/ticketing/trooper-trot-to-benefit-wounded-warriors-project",
    category: "Non-Equestrian",
    tags: ["Community", "Fun Walk", "Dog Walk", "Open House", "Wounded Warriors", "Free"],
    location: "Carolina Horse Park Grounds",
    rating: "Free Community Event",
    featured: false,
    organizer: {
      name: "Carolina Horse Park",
      email: "helen@carolinahorsepark.com",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road",
      city: "Raeford",
      state: "NC",
      zip: "28376",
      country: "United States",
      phone: "910-875-2074",
    },
    additionalInfo: "Schedule of Events:\n• 9:00 AM: Trooper Trot Fun Walk & Dog Walk — Free to All\n• 10:00 AM – 11:30 AM: Community Volunteer Work Hour (light, family-friendly tasks)\n• 11:30 AM: \"Fireman's Cookout\" & Wounded Warrior Speaker at the Donovan Pavilion\n\nFireman's Cook Out ticket: $15 per person (Burger, Hot Dogs & Salads). Get tickets at zeffy.com.",
  },
  {
    id: 16,
    slug: "war-horse-championships",
    series: "War Horse Event Series",
    name: "War Horse Event Series Championships",
    date: "November 6 – November 8",
    startDate: "2026-11-06",
    endDate: "2026-11-08",
    description: "The War Horse Event Series Championships is the culminating competition of the season, bringing together the top horse-and-rider combinations from across the series for a premier USEA-recognized Eventing competition at Carolina Horse Park. Featuring Dressage, Show Jumping, and Cross Country, this three-phase championship event celebrates excellence, dedication, and the sport of Eventing at its finest.",
    accentColor: "#688EB4",
    entryLink: "#",
    entryOpenDate: "September 29, 2026",
    entryCloseDate: "October 31, 2026",
    rvLink: "mailto:info@carolinahorsepark.com",
    stablingEmail: "info@carolinahorsepark.com",
    prizeListLink: "#",
    schoolingFormLink: "https://www.jotform.com/build/260014483672151",
    category: "Eventing",
    tags: ["USEA", "Show Jumping", "Cross Country", "Dressage", "War Horse Series", "Championships"],
    location: "Cross-Country Course",
    rating: "USEA Season Championships",
    spots: 40,
    totalSpots: 55,
    featured: true,
    organizer: {
      name: "Carolina Horse Park",
      email: "secretary@carolinahorsepark.com",
      phone: "910-690-4295",
      website: "https://carolinahorsepark.com",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road",
      city: "Raeford",
      state: "NC",
      zip: "28376",
      country: "United States",
      phone: "910-690-4295",
    },
    additionalInfo: "Entries Open: September 29 | Entries Close: October 31. Online entry, schooling forms, CHP liability waiver, grounds map, and WHES WhatsApp Group available on the event website. Ride Times, Order of Go, Show Jumping Courses, Cross Country Maps, and Dressage Tests posted closer to the event. Official Videographer: Equireel | Official Photographer: High Time Photography.",
    seriesSponsorsTitle: "WHES Sponsors",
    seriesSponsors: [
      { name: "Foundation Equine Clinic", website: "https://foundationequineclinic.com" },
      { name: "DMP Equine Insurance" },
      { name: "Visit Pinehurst, Southern Pines, Aberdeen", website: "https://homeofgolf.com" },
      { name: "Cabin Branch Tack Shop" },
      { name: "Southern Pawz Spa & Boutique" },
      { name: "Cargill", website: "https://cargill.com" },
      { name: "Nutrena", website: "https://nutrenaworld.com" },
      { name: "County Saddlery" },
      { name: "Roasted and Toasted" },
      { name: "Kent Nutrition", logoScale: 0.7, website: "https://www.kentfeeds.com" },
      { name: "Blue Pine" },
      { name: "American Regent" },
      { name: "WHES Community Partner" },
      { name: "Correct Connect" },
      { name: "Schneiders" },
      { name: "Aberdeen Supply Company" },
      { name: "Thomas Tire | Commercial & Offroad" },
      { name: "Setters' Run Farm" },
      { name: "Yarborough Equine" },
      { name: "Stubben" },
      { name: "Lisa Dreher Bell" },
      { name: "Cassidy Sitton" },
    ],
  },
  {
    id: 17,
    slug: "dressage-at-the-park",
    series: "Dressage at the Park",
    name: "Dressage At The Park",
    date: "November 14 – November 15",
    startDate: "2026-11-14",
    endDate: "2026-11-15",
    description: "Dressage at the Park is a USEF/USDF-sanctioned dressage competition held at Carolina Horse Park, welcoming riders from Community through the upper levels. With online entries and a welcoming atmosphere, this late-season show is a wonderful opportunity to close out the year on a high note. Whether you are competing for scores, experience, or personal milestones, Dressage at the Park offers a well-organized, friendly competition for all levels.",
    accentColor: "#8B6BAE",
    entryLink: "#",
    rvLink: "mailto:info@carolinahorsepark.com",
    stablingEmail: "info@carolinahorsepark.com",
    prizeListLink: "#",
    category: "Dressage",
    tags: ["Dressage", "USEF", "USDF", "Community"],
    location: "Dressage Ring A",
    rating: "USEF/USDF Sanctioned",
    spots: 18,
    totalSpots: 30,
    featured: false,
    organizer: {
      name: "Carolina Horse Park – Dressage at the Park",
      email: "ssdllcinfo@gmail.com",
      website: "https://carolinahorsepark.com",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road",
      city: "Raeford",
      state: "NC",
      zip: "28376",
      country: "United States",
      phone: "910-875-2074",
    },
    additionalInfo: "Online entries open. Categories: Community, Dressage, Equestrian, Volunteer. Official Photographer: JSK Photography. Contact the organizer at ssdllcinfo@gmail.com for more information.",
  },
  {
    id: 21,
    slug: "satp-haunted-classic",
    series: "Sedgefield at the Park",
    name: "SATP Haunted Classic",
    date: "October 23 – October 25",
    startDate: "2026-10-23",
    endDate: "2026-10-25",
    description: "Join us for the SATP Haunted Classic — a NCHJA/SCHJA 'C' show with a spooky twist! Competitors are invited to come in costume and celebrate fall in the Sandhills. All the great competition you expect from Sedgefield at the Park, with a little Halloween spirit.",
    accentColor: "#4a7c59",
    entryLink: "https://horseshowsonline.com",
    rvLink: "mailto:shows@sedgefieldatthepark.com",
    stablingEmail: "shows@sedgefieldatthepark.com",
    prizeListLink: "https://sedgefieldatthepark.com/prize-lists-documents/",
    category: "Hunter/Jumper",
    location: "Main Arena & Grand Prix Field",
    rating: "'C' Rated NCHJA/SCHJA",
    spots: 40,
    totalSpots: 60,
    featured: true,
    tags: ["Hunter/Jumper", "NCHJA", "SCHJA", "Sedgefield At The Park", "Costume", "Halloween"],
    eventWebsite: "https://www.sedgefieldatthepark.com",
    organizer: {
      name: "Sedgefield at the Park",
      website: "https://www.sedgefieldatthepark.com",
      email: "shows@sedgefieldatthepark.com",
      phone: "336-707-2056",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road, Raeford, NC 28376",
      phone: "910-875-2074",
      website: "https://carolinahorsepark.com",
    },
    additionalInfo: "Competitors are encouraged to come in costume! Entries are processed via HorseShowsOnline.com. For full details, prize lists, and schedules, visit the official Sedgefield at the Park website.",
  },
  {
    id: 18,
    slug: "sedgefield-c-nov",
    series: "Sedgefield at the Park",
    name: "Sedgefield At The Park 'C'",
    date: "November 20 – November 22",
    startDate: "2026-11-20",
    endDate: "2026-11-22",
    description: "The Sedgefield at the Park Hunter Jumper Series offers a premier show experience at the Carolina Horse Park, featuring top-notch competition in a welcoming atmosphere. Sanctioned by the United States Equestrian Federation (USEF) and the United States Hunter Jumper Association (USHJA), this series provides riders of all levels with the opportunity to compete in a professionally run, high-quality event.",
    accentColor: "#4a7c59",
    entryLink: "https://horseshowsonline.com",
    rvLink: "mailto:shows@sedgefieldatthepark.com",
    stablingEmail: "shows@sedgefieldatthepark.com",
    prizeListLink: "https://sedgefieldatthepark.com/prize-lists-documents/",
    category: "Hunter/Jumper",
    tags: ["USEF", "USHJA", "Hunter", "Jumper", "Sedgefield Series"],
    location: "Main Arena & Grand Prix Field",
    rating: "'C' Rated NCHJA/SCHJA",
    spots: 10,
    totalSpots: 60,
    featured: false,
    organizer: {
      name: "Sedgefield at the Park",
      email: "shows@sedgefieldatthepark.com",
      phone: "336-707-2056",
      website: "https://sedgefieldatthepark.com",
    },
    venue: {
      name: "Carolina Horse Park",
      address: "2814 Montrose Road",
      city: "Raeford",
      state: "NC",
      zip: "28376",
      country: "United States",
      phone: "910-875-2074",
    },
    additionalInfo: "For full details, prize lists, and schedules, visit the official Sedgefield at the Park website. Entries are processed via HorseShowsOnline.com.",
  },
];

export const listedCompetitorEvents = competitorEvents.filter((event) => !event.unlisted);

export function getEventBySlug(slug: string): CompetitorEvent | undefined {
  return competitorEvents.find((e) => e.slug === slug);
}
