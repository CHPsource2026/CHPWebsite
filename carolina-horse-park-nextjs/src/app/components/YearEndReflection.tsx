import { useEffect } from "react";
import { NewsStoryDetails } from "./NewsStoryDetails";

export const yearEndReflection = {
  id: "year-end-reflection",
  title: "Honoring Our Heritage, Investing in Our Future",
  subtitle: "A 2026 Year-End Reflection from the Carolina Horse Park",
  introduction: "As 2026 comes to a close, we want to reflect on a wonderful year and thank the riders, owners, trainers, sponsors, donors, volunteers, spectators and friends who make our 317 acres in the Sandhills such a special place.",
};

type StorySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  closing?: string;
  sections?: StorySection[];
};

const sections: StorySection[] = [
  {
    heading: "Celebrating a Wonderful 2026",
    sections: [
      {
        heading: "Carolina International CCI & H.T.",
        paragraphs: [
          "With the generous support of Title Sponsor Setters' Run Farm, the 2026 Carolina International (CI) welcomed 39 CCI4*-S starters and served as a premier qualifier for the US Equestrian Open, producing four of the ten highest-rated performances across the entire 2026 series. For the first time, CCI4*-S dressage was held on our grass arena, helping prepare horses and riders for international competition abroad.",
          "Tamie Smith and Lillet 3 claimed the CCI4*-S victory on a score of 29.7, setting the stage for Tamie's record-breaking US Equestrian Open Series score of 265 points. The Carolina International serves as the premier early-season springboard to the world’s biggest stages, attracting many of the top horse and rider combinations in North America. Each member of the U.S. Bronze Medal-winning Eventing World Championship team - Will Coleman, Boyd Martin, Phillip Dutton, and Caroline Pamukcu - as well as individual competitor Tamie Smith, competed at the event known for its exceptional footing and signature cross country courses designed by the world-renowned, Derek di Grazia.",
        ],
      },
      {
        heading: "The Treehouse Event Series – Recognized Eventing",
        paragraphs: ["Generously presented by Breezeway Sporthorse & Diagnostic Clinic and Friendship Veterinary Imaging Center, our USEA/USEF recognized competitions included the Southern Pines Horse Trials, Longleaf Pine Horse Trials, the national divisions of the Carolina International and Five Points Horse Trials, providing valuable opportunities for riders to develop and progress through the levels of our sport."],
      },
      {
        heading: "War Horse Event Series & Championships",
        paragraphs: [
          "Presented by Foundation Equine Clinic, the War Horse Event Series (WHES) remained a cornerstone of grassroots eventing in the Southeast, welcoming first-time eventers through international competitors at six schooling competitions, dedicated pre-event schooling opportunities and our November Championships.",
          "Congratulations to our 2026 WHES special award and leaderboard champions:",
        ],
        items: [
          "Second Chance Award: Kristyn Hooper and Azkaban",
          "Pony Power Award: Caly Shouldis and Bo on the Go",
          "WHES Team Championship: The Valkyries – Madilynn Taylor/The Pied Piper, Elena Goodberry/Tater Tot, Amy Warren/Ballymore's Southern Belle and Morgan Wathen/Queen of Hearts",
          "Claire Bruno/Bugsy Adult Amateur Leaderboard: Jennifer Cobb",
          "Sergeant Reckless Active-Duty Leaderboard: Darlene Straub",
          "Sergeant Reckless Military Dependents Leaderboard: Kristyn Hooper",
        ],
      },
      {
        heading: "Beyond Eventing",
        paragraphs: [
          "We were pleased to continue welcoming Sedgefield at the Park Hunter/Jumper Shows, NCHJA “A” rated hunter/jumper competitions, Pipe Openers, NCDCTA Dressage Championships and Dressage at the Park.",
          "The Park welcomed visitors for the Moore County Kennel Club Dog Show, 5K Fun Run, Dog Agility and Chili Cook-Off, Trooper Trot Dog Walk, Birds of Prey Community Event, cyclocross competition and private celebrations. We love seeing more members of our local community discover and enjoy the Park!",
        ],
      },
    ],
  },
  {
    heading: "An Extraordinary Gift and a Lasting Legacy",
    paragraphs: [
      "One of the most significant milestones in the Park's history came with a transformative $1.15 million gift from the Estate of Faith Caldwell.",
      "To honor Faith's legacy and passion for equestrian sport, we are developing an educational clinic series focused on equine conditioning, pacing and horsemanship along with plans to dedicate the Faith Caldwell Loop on our cross country course.",
      "Her extraordinary generosity is an investment in the preservation of our grounds, the future of the Park and generations of equestrians to come.",
    ],
  },
  {
    heading: "Growing Our Community Connections",
    sections: [
      {
        heading: "The 2026 Project",
        paragraphs: ["Thanks to the generosity of 321 donors, The 2026 Project raised more than $25,000 this fall to support new hunter/jumper and cross country jumps, replacement equipment and much needed facility maintenance. Every contribution made a difference and we are grateful to everyone who helped make this initiative a success!"],
      },
      {
        heading: "Our Charitable Partners",
        paragraphs: ["As a nonprofit organization, we believe in giving back to the communities that support us. We are excited to expand our outreach through partnerships with seven charitable organizations that share our mission and values:"],
        items: [
          "Brooke USA",
          "Wounded Warrior Project",
          "Weymouth Equestrians",
          "The Alltru Foundation",
          "The Hounds Foundation",
          "Upchurch Elementary Family Resource Center",
          "Hoke County Open Door Soup Kitchen",
        ],
        closing: "Together, we look forward to supporting veterans, military families, local youth, families in need and animal welfare, both in the Sandhills and beyond.",
      },
    ],
  },
  {
    heading: "Looking Ahead to an Exciting 2027",
    sections: [
      {
        heading: "Carolina International CCI & H.T. | March 18-21",
        paragraphs: [
          "Our flagship competition will feature $50,000 in FEI prize money with Brooke USA joining us as our charitable partner.",
          "We are also honored to host the inaugural presentation of the Better and Better/J. Michael Plumb Trophy. This USEA perpetual trophy will recognize a horse and rider combination demonstrating exceptional progression, classical horsemanship and partnership. The recipient will receive a $5,000 training grant, a commemorative keeper trophy and permanent recognition on the perpetual trophy housed at the Park.",
        ],
      },
      {
        heading: "Returning Favorites & New Competitions",
        paragraphs: ["Alongside our full calendar of returning competitions, we are excited to introduce the Moore County Hunt Team Chase in March, welcome Combined Driving back to the Park on April 30-May 2 and share plans for a new fall FEI-sanctioned event."],
      },
      {
        heading: "More Opportunities to Enjoy the Park",
        paragraphs: [
          "Our expanded community calendar will include Food Truck Rodeos, Movies at the Park, Birds of Prey, Touch a Truck and more.",
          "The popular Painted Ponies Art Walk and Auction is also expanding to become the Painted Ponies & Pups Art Walk and Auction! With the Art Walk extended through May, visitors will have even more time to enjoy our talented artists' creations, explore our local communities and support the Park.",
        ],
      },
      {
        heading: "Continued Facility Improvements",
        paragraphs: ["Building on recent wash stall improvements and tree maintenance, our 2027 plans include office building improvements, expanded maintenance shop space, additional security measures and improved drainage around our arenas."],
      },
    ],
  },
  {
    heading: "The People Who Make It All Possible",
    paragraphs: [
      "Behind everything we accomplish is an incredible team of dedicated individuals.",
      "A special thank you to our grounds crew, Bob Thornton, Tommy Anderson, Ricky McMillan and Nigel Leslie and Curtis Stubbs; our programs and administration team, Helen Murray, Cheryl Davis, Laura Sastoque, Dee Charbonnet, Jordyn Mary and Whitney Bryant; our returning Director of Development and Marketing, Shannon Habenicht; event organizers, Max Corcoran and Margaret Crevar; event secretary Sarah Thomas; and our land management partners, Knowlbrook Farms and Empire Enterprises.",
      "To our amazing volunteers who generously give their time throughout the year, thank you for your hard work, enthusiasm and commitment to making our events possible.",
      "As we enter 2027, we are excited to welcome four new members to our Board of Directors and extend our heartfelt appreciation to retiring Board members Annie Eldridge and Joan Hilsman for their many years of dedication and service to the Carolina Horse Park.",
    ],
  },
  {
    heading: "Thank You for Being Part of Our Story",
    paragraphs: [
      "As a 501(c)(3) nonprofit organization, the Carolina Horse Park relies on the generosity and involvement of our community. Every sponsorship, donation, volunteer hour and event entry helps sustain the Park, support equestrian sport and preserve this special place for future generations.",
      "We are proud of what we accomplished together in 2026 and excited about what lies ahead. Thank you for believing in the Park and being part of our story.",
      "From all of us at the Carolina Horse Park, we wish you and your families a happy, healthy New Year and look forward to welcoming you back through our gates in 2027!",
    ],
  },
];

function ReflectionSection({ section, nested = false }: { section: StorySection; nested?: boolean }) {
  const Heading = nested ? "h5" : "h4";
  return (
    <div className="space-y-3">
      <Heading className={`font-bold text-[#1a2b1f] ${nested ? "text-lg" : "text-2xl"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
        {section.heading}
      </Heading>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.items && (
        <ul className="list-disc space-y-1 pl-5">
          {section.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {section.closing && <p>{section.closing}</p>}
      {section.sections?.map((child) => <ReflectionSection key={child.heading} section={child} nested />)}
    </div>
  );
}

export function YearEndReflection() {
  const { id, title, subtitle, introduction } = yearEndReflection;

  useEffect(() => {
    if (window.location.hash !== `#${id}`) return;
    const frame = window.requestAnimationFrame(() => {
      const article = document.getElementById(id);
      const details = article?.querySelector("details");
      if (details) details.open = true;
      article?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [id]);

  return (
    <article id={id} aria-labelledby="year-end-reflection-title" className="scroll-mt-28 rounded-xl border border-[#1a2b1f]/11 bg-white p-7 shadow-[0_14px_38px_rgba(26,43,31,0.08)] md:p-10 lg:p-12">
      <header className="mb-3">
        <span className="mb-4 inline-block rounded bg-[#e8e4d6] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1a2b1f]">
          From the Park
        </span>
        <h3 id="year-end-reflection-title" className="font-bold leading-[1.15] text-[#1a2b1f]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.65rem, 3vw, 2.45rem)" }}>
          {title}
        </h3>
        <p className="my-4 text-lg font-semibold text-[#1a2b1f]" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {subtitle}
        </p>
        <p className="max-w-[82ch] text-[15px] leading-relaxed text-[#48574c]" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {introduction}
        </p>
      </header>
      <NewsStoryDetails title={title}>
        <div className="max-w-[82ch] space-y-7 text-[15px] leading-[1.82] text-[#48574c]" style={{ fontFamily: "'Outfit', sans-serif" }}>
          <div className="space-y-3">
            <p>Dear Carolina Horse Park Community,</p>
            <p>{introduction}</p>
            <p>From international and grassroots competitions to community gatherings and extraordinary generosity, there is much to celebrate in 2026 and even more to look forward to in 2027!</p>
          </div>
          {sections.map((section) => <ReflectionSection key={section.heading} section={section} />)}
          <div className="border-t border-[#1a2b1f]/11 pt-5">
            <p className="mb-3">With heartfelt gratitude,</p>
            <p className="font-semibold text-[#1a2b1f]">The Executive Committee of the Carolina Horse Park Foundation Board of Directors</p>
            <p>Katherine Thornton, President &amp; Chairperson</p>
            <p>Susan Plumb · Mike Hardgrove · Gilbert “Punky” Mudge</p>
          </div>
        </div>
      </NewsStoryDetails>
    </article>
  );
}
