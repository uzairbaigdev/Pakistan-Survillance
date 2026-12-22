import { OfficeLocationPage } from "@/components/shared/office-location-page";
import { officeLocations } from "@/data/offices";

export const metadata = {
  title: "DHA Experience Center",
  description: "Visit or contact the Pakistan Surveillance DHA Experience Center in Karachi.",
};

export default function DhaOfficePage() {
  return <OfficeLocationPage office={officeLocations.dha} />;
}
