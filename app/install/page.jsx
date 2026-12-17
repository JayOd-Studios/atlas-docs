import DocPage from "../src/components/DocPage.jsx";
import InstallPage from "../src/pages/InstallPage.jsx";

export const metadata = {
  title: "Install the CLI — Atlas Docs",
  description:
    "Install the Atlas CLI with npm, pnpm or bun, check the requirements and verify the install."
};

export default function Page() {
  return (
    <DocPage slug="install">
      <InstallPage />
    </DocPage>
  );
}
