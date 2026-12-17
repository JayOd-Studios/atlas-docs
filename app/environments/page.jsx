import DocPage from "../src/components/DocPage.jsx";
import EnvironmentsPage from "../src/pages/EnvironmentsPage.jsx";

export const metadata = {
  title: "Environment variables, previews and rollbacks — Atlas Docs",
  description:
    "Scope variables with --env, ship previews without --prod, and understand how released traffic moves and rolls back."
};

export default function Page() {
  return (
    <DocPage slug="environments">
      <EnvironmentsPage />
    </DocPage>
  );
}
