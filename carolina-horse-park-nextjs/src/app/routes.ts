import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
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
import { NotFoundPage, RouteErrorBoundary } from "./pages/NotFoundPage";
import { FacilitiesMapPage } from "./pages/FacilitiesMapPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      { index: true, Component: HomePage },
      { path: "events", Component: EventsPage },
      { path: "events/sedgefield", Component: SedgefieldPage },
      { path: "events/satp-haunted-classic", Component: SatpHauntedClassicPage },
      { path: "events/carolina-international", Component: CarolinaInternationalPage },
      { path: "events/war-horse", Component: WarHorsePage },
      { path: "events/recognized-eventing", Component: RecognizedEventingPage },
      { path: "events/driving-events", Component: DrivingEventsPage },
      { path: "events/non-equestrian", Component: NonEquestrianPage },
      { path: "events/:slug", Component: EventDetailPage },
      { path: "competitors", Component: CompetitorsPage },
      { path: "visit", Component: VisitPage },
      { path: "visit/faq", Component: VisitFaqPage },
      { path: "visit/grounds", Component: VersatileGroundsPage },
      { path: "visit/directions-lodging", Component: DirectionsLodgingPage },
      { path: "visit/interactive-facilities-map", Component: FacilitiesMapPage },
      { path: "support", Component: SupportPage },
      { path: "support/corporate-sponsorship", Component: CorporateSponsorshipPage },
      { path: "support/donor", Component: DonorPage },
      { path: "support/painted-ponies", Component: PaintedPoniesPage },
      { path: "support/volunteer", Component: VolunteerPage },
      { path: "support/buy-a-brick", Component: BuyABrickPage },
      { path: "support/artists", Component: ArtistsPage },
      { path: "about", Component: AboutPage },
      { path: "about/foundation-impact", Component: FoundationImpactPage },
      { path: "about/board-of-directors", Component: BoardOfDirectorsPage },
      { path: "about/team", Component: TeamPage },
      { path: "about/mission-vision", Component: MissionVisionPage },
      { path: "about/careers", Component: CareersPage },
      { path: "about/land-conservation", Component: LandConservationPage },
      { path: "about/news-media", Component: NewsMediaPage },
      { path: "vendors", Component: VendorPage },
      { path: "contact", Component: ContactPage },
      { path: "sponsor-preview/linder-tt", Component: LinderSponsorConceptPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
