import { useSearchParams } from "react-router";
import { SubPageHero } from "../components/SubPageHero";
import { EventCalendar } from "../components/EventCalendar";

export function EventsPage() {
  const [searchParams] = useSearchParams();
  const slugFilter = searchParams.get("filter") ?? undefined;

  return (
    <div style={{ background: "#f0ece0" }}>
      <SubPageHero
        label="2027 Season"
        title="Events Calendar"
        subtitle="USEF-rated Hunter/Jumper shows, USEA-recognized eventing, dressage schooling shows, and community events throughout the year."
        accentColor="#4a7c59"
        breadcrumb="Events"
        videoId="1214006933"
        hideBreadcrumb
      />
      <EventCalendar theme="light" showHeader={false} breadcrumb="Events" accentColor="#4a7c59" initialSlugFilter={slugFilter} showPastEvents includeUnlisted />
    </div>
  );
}
