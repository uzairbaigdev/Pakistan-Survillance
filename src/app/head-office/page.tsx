import { OfficeLocationPage } from "@/components/shared/office-location-page";
import { officeLocations } from "@/data/offices";

export const metadata = {
  title: "Head Office",
  description: "Visit or contact the Pakistan Surveillance Head Office in Karachi.",
};

export default function HeadOfficePage() {
  return <OfficeLocationPage office={officeLocations.head} />;
}
