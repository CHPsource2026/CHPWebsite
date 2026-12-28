"use client";

import { HomePage } from "./pages/HomePage";
import { LinderSponsorConceptPage } from "./pages/LinderSponsorConceptPage";
import { EventsPage } from "./pages/EventsPage";
import { CompetitorsPage } from "./pages/CompetitorsPage";
import { VisitPage } from "./pages/VisitPage";
import { SupportPage } from "./pages/SupportPage";
import { AboutPage } from "./pages/AboutPage";
import { BoardOfDirectorsPage } from "./pages/BoardOfDirectorsPage";
import { TeamPage } from "./pages/TeamPage";
import { SedgefieldPage } from "./pages/SedgefieldPage";
import { SatpHauntedClassicPage } from "./pages/SatpHauntedClassicPage";
import { WarHorsePage } from "./pages/WarHorsePage";
import { CarolinaInternationalPage } from "./pages/CarolinaInternationalPage";
import { EventDetailPage } from "./pages/EventDetailPage";
import { VendorPage } from "./pages/VendorPage";
import { ContactPage } from "./pages/ContactPage";
import { NonEquestrianPage } from "./pages/NonEquestrianPage";
import { RecognizedEventingPage } from "./pages/RecognizedEventingPage";
import { CorporateSponsorshipPage } from "./pages/CorporateSponsorshipPage";
import { DonorPage } from "./pages/DonorPage";
import { PaintedPoniesPage } from "./pages/PaintedPoniesPage";
import { VolunteerPage } from "./pages/VolunteerPage";
import { VersatileGroundsPage } from "./pages/VersatileGroundsPage";
import DirectionsLodgingPage from "./pages/DirectionsLodgingPage";
import { ArtistsPage } from "./pages/ArtistsPage";
import { CareersPage } from "./pages/CareersPage";
import { LandConservationPage } from "./pages/LandConservationPage";
import { MissionVisionPage } from "./pages/MissionVisionPage";
import { BuyABrickPage } from "./pages/BuyABrickPage";
import { DrivingEventsPage } from "./pages/DrivingEventsPage";
import { VisitFaqPage } from "./pages/VisitFaqPage";
import { NewsMediaPage } from "./pages/NewsMediaPage";
import { FoundationImpactPage } from "./pages/FoundationImpactPage";
import { FacilitiesMapPage } from "./pages/FacilitiesMapPage";

export function RouteView({ path, filter }: { path: string; filter?: string }) {
  switch (path) {
    case "/":
      return <HomePage />;
    case "/events":
      return <EventsPage filter={filter} />;
    case "/events/sedgefield":
      return <SedgefieldPage />;
    case "/events/satp-haunted-classic":
      return <SatpHauntedClassicPage />;
    case "/events/carolina-international":
      return <CarolinaInternationalPage />;
    case "/events/war-horse":
      return <WarHorsePage />;
    case "/events/recognized-eventing":
      return <RecognizedEventingPage />;
    case "/events/driving-events":
      return <DrivingEventsPage />;
    case "/events/non-equestrian":
      return <NonEquestrianPage />;
    case "/competitors":
      return <CompetitorsPage />;
    case "/visit":
      return <VisitPage />;
    case "/visit/faq":
      return <VisitFaqPage />;
    case "/visit/grounds":
      return <VersatileGroundsPage />;
    case "/visit/directions-lodging":
      return <DirectionsLodgingPage />;
    case "/visit/interactive-facilities-map":
      return <FacilitiesMapPage />;
    case "/support":
      return <SupportPage />;
    case "/support/corporate-sponsorship":
      return <CorporateSponsorshipPage />;
    case "/support/donor":
      return <DonorPage />;
    case "/support/painted-ponies":
      return <PaintedPoniesPage />;
    case "/support/volunteer":
      return <VolunteerPage />;
    case "/support/buy-a-brick":
      return <BuyABrickPage />;
    case "/support/artists":
      return <ArtistsPage />;
    case "/about":
      return <AboutPage />;
    case "/about/foundation-impact":
      return <FoundationImpactPage />;
    case "/about/board-of-directors":
      return <BoardOfDirectorsPage />;
    case "/about/team":
      return <TeamPage />;
    case "/about/mission-vision":
      return <MissionVisionPage />;
    case "/about/careers":
      return <CareersPage />;
    case "/about/land-conservation":
      return <LandConservationPage />;
    case "/about/news-media":
      return <NewsMediaPage />;
    case "/vendors":
      return <VendorPage />;
    case "/contact":
      return <ContactPage />;
    case "/sponsor-preview/linder-tt":
      return <LinderSponsorConceptPage />;
    default: {
      const slug = path.startsWith("/events/") ? path.slice("/events/".length) : "";
      return <EventDetailPage slug={slug} />;
    }
  }
}
