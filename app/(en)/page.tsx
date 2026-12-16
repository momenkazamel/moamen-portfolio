import { HomeView, homeMetadata } from "@/components/pages/home-view";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomeView locale="en" />;
}
