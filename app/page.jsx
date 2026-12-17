import DocPage from "./src/components/DocPage.jsx";
import DeployPage from "./src/pages/DeployPage.jsx";

export const metadata = {
  title: "Deploy your first app — Atlas Docs",
  description:
    "Deploy a build to the region you name in one command: prerequisites, flags, expected output and how to verify the release."
};

export default function Page() {
  return (
    <DocPage slug="deploy">
      <DeployPage />
    </DocPage>
  );
}
