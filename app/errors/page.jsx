import DocPage from "../src/components/DocPage.jsx";
import ErrorsPage from "../src/pages/ErrorsPage.jsx";

export const metadata = {
  title: "Errors — Atlas Docs",
  description:
    "Atlas API error codes, the JSON error body, CLI exit codes and retry guidance."
};

export default function Page() {
  return (
    <DocPage slug="errors">
      <ErrorsPage />
    </DocPage>
  );
}
