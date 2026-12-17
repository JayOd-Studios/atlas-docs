import DocPage from "../src/components/DocPage.jsx";
import RegionsPage from "../src/pages/RegionsPage.jsx";

export const metadata = {
  title: "Regions — Atlas Docs",
  description:
    "Available Atlas regions, how to choose one with --region, and what happens when the nearest region is used."
};

export default function Page() {
  return (
    <DocPage slug="regions">
      <RegionsPage />
    </DocPage>
  );
}
