import type { BoardMember } from "../hooks/useWPBoardMembers";

const CMS_UPLOADS = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/08";
const CMS_UPLOADS_09 = "https://cms.carolinahorsepark.com/wp-content/uploads/2026/09";

export const STATIC_BOARD_MEMBERS: BoardMember[] = [
  {
    name: "Katherine Farrell Thornton",
    title: "Chairperson & President",
    img: `${CMS_UPLOADS}/Katherine-Farrell-Thornton.webp`,
    imgPosition: "center 12%",
    bio: "Katherine brings over 30 years of experience in corporate strategy, enterprise program management, and consulting. Currently a Senior Director at TIAA in Wealth Management, she holds an MBA from Wake Forest University. A lifelong horsewoman, she previously served as Interim Executive Director at Great Meadow in Virginia and as Development Director for a non-profit serving adults with developmental disabilities. She and her husband Bob own a horse farm in Salisbury, NC.",
    committees: [
      "Co-chair: Fundraising & Hunter Jumper Committees",
      "Member: Finance & Strategic Planning",
    ],
  },
  {
    name: "Cassidy Oeltjen",
    title: "1st Vice President",
    img: `${CMS_UPLOADS}/Cassidy-Oeltjen.jpg`,
    imgPosition: "center 15%",
    bio: "A third-generation equestrian from Cobden, Illinois, Cassidy has operated C-Horse Equestrian since 2010, competing through Fourth Level dressage, Intermediate eventing, international hunter derbies, and Level 3 western dressage. In 2017 she co-purchased Sporting Services Dressage, producing 25+ shows per year, and recently achieved her FEI Eventing Stewards License. She is founder of Dumpster Fire Dressage and The Clever Beast Studio, and resides in Mamers with her husband and son.",
    committees: [
      "Chair: Dressage Committee",
    ],
  },
  {
    name: "Annie Eldridge",
    title: "2nd Vice President",
    img: `${CMS_UPLOADS}/Annie-Eldridge.webp`,
    imgPosition: "center 15%",
    bio: "Annie Eldridge serves as a dedicated member of the Carolina Horse Park Foundation Board of Directors, contributing her expertise and passion for equestrian sport to help guide the park's strategic direction and mission.",
    committees: [
      "Co-chair: Eventing Committee",
    ],
  },
  {
    name: "Mike Hardgrove",
    title: "Treasurer",
    img: `${CMS_UPLOADS_09}/Mike-Hardgrove.png`,
    imgPosition: "center 15%",
    bio: "",
    committees: [
      "Chair: Finance Committee",
      "Member: Governance Committee",
    ],
  },
  {
    name: "Don Warren",
    title: "Interim Executive Director",
    img: `${CMS_UPLOADS}/Don-Warren.webp`,
    imgPosition: "center 15%",
    bio: "Don grew up in an equestrian family on horse farms, raising, training, fox hunting, and competing for over 50 years. He has built and operated four farms and lives on his horse farm in Southern Pines, NC. With over 40 years of professional experience in oil, chemical, and bio-based industries, his mission is to drive sustainable growth at the Carolina Horse Park, building on its past success to benefit the future of all equestrian sports in the Carolinas.",
    committees: [
      "Member: Finance | Land Mgmt | Eventing | Carolina International Committees",
    ],
  },
  {
    name: 'Elba "Letty" Baker',
    title: "Board Member",
    img: `${CMS_UPLOADS_09}/LettyBaker.jpg`,
    imgPosition: "center 15%",
    bio: "",
    committees: [
      "Chair: Governance Committee",
    ],
  },
  {
    name: "Joan Hilsman",
    title: "Board Member",
    img: `${CMS_UPLOADS_09}/IMG_5461-scaled.jpg`,
    imgPosition: "center 20%",
    bio: "Joan began riding at age 6 in Illinois and later moved with her family to their beef cattle ranch in Arkansas, where she and her twin were active in western riding before switching to Hunter/Jumper. After graduating from Cal Poly, she taught Veterinary Technology and Biology across five states for 40 years, also living abroad in France and the UK. She began eventing 40 years ago and currently owns a farm near Carolina Horse Park with 3 competition horses.",
    committees: [
      "Chair: Awards Committee",
    ],
  },
  {
    name: "Susan Beebee Plumb",
    title: "Board Member",
    img: `${CMS_UPLOADS}/Susan-Beebee-Plumb.png`,
    imgPosition: "center 15%",
    bio: "Susan has been a fixture of the North Carolina eventing community for over four decades. Alongside her husband Charlie, she operates CDP Stables in Vass with a horse-first approach to training. As a 5-star eventing veteran and Kentucky Three-Day Event finisher, she focuses on sustainable growth, athlete safety, and the highest competitive standards. Living in the Sandhills, she serves as a vital bridge between the board's strategic goals and the practical needs of the equestrian community.",
    committees: [
      "Co-chair: Fundraising | Carolina International | Eventing Committees",
      "Member: Finance | Strategic Planning Committees",
    ],
  },
  {
    name: "Gilbert Mudge",
    title: "Board Member",
    img: `${CMS_UPLOADS}/Gilbert-Mudge-scaled.jpeg`,
    imgPosition: "center 20%",
    bio: "Gilbert (Punky) Mudge, MD is a retired physician, frustrated farmer, and weekend equestrian. He is Professor of Medicine, Emeritus at Harvard Medical School, where his expertise was heart failure. In 1983 he started the first cardiac transplant program in New England, and later served as President and CEO of Partners Healthcare International, initiating innovative global healthcare programs. Punky and his family have been long-term equestrian enthusiasts — his wife Bobbie served on the CHP Board during its early formative years. Following an enjoyable but lackluster career in eventing, he took up competitive driving in 2017. He and Bobbie now enjoy supporting the equestrian passions of six grandchildren.",
    committees: [
      "Chair: Driving Committee | Community Outreach | Strategic Planning Committees",
    ],
  },
  {
    name: "Sydney Elliott",
    title: "Board Member",
    img: `${CMS_UPLOADS}/Sydney-Elliott-scaled.jpeg`,
    imgPosition: "center 12%",
    bio: "Sydney Elliott is a lifelong equestrian, high-performance athlete in eventing, and advocate for the continued growth of the sport. She has represented the United States at the highest levels of international eventing and brings extensive experience in high-performance sport, athlete representation, governance, and equestrian sport administration. Sydney serves on the USEF Board of Directors and several committees focused on athlete representation and eventing, and co-chairs the Carolina International — one of North America's premier equestrian events.",
    committees: [
      "Co-chair: Carolina International Committee",
    ],
  },
  {
    name: "Julia Bulkeley",
    title: "Board Member",
    img: `${CMS_UPLOADS}/Julia-Bulkeley.webp`,
    imgPosition: "center 12%",
    bio: "Born in South Africa, Julia started riding at age 6 and represented her province on the equitation team before her family immigrated to the USA. After a 17-year break, she returned to riding as an adult amateur and fell in love with eventing — her first rated show in the USA was at Carolina Horse Park in 2013. Outside of riding, Julia is a board-certified Orthopedic Surgeon with OrthoCarolina and lives with her husband at their farm in Hoke County.",
    committees: [
      "Member: Safety & Risk Mgmt Committee",
    ],
  },
];
