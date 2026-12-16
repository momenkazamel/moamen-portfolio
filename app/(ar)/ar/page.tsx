import { HomeView, homeMetadata } from "@/components/pages/home-view";

export const metadata = homeMetadata("ar");

export default function Page() {
  return <HomeView locale="ar" />;
}
