import CodeBlock from "./CodeBlock.jsx";
import DocHeading from "./DocHeading.jsx";
import Helpful from "./Helpful.jsx";
import TableWrap from "./TableWrap.jsx";
import Toc from "./Toc.jsx";
import { tocByPage } from "../data.js";

const installTabs = [
  { value: "npm", label: "npm", code: "npm install --global @atlas/cli" },
  { value: "pnpm", label: "pnpm", code: "pnpm add --global @atlas/cli" },
  { value: "bun", label: "bun", code: "bun add --global @atlas/cli" }
];

export default function InstallGuide({
  hidden,
  active,
  activeId,
  onSectionLink,
  onPageLink
}) {
  return (
    <article className="doc" data-article="install" id="install" hidden={hidden}>
      <div className="doc-body">
        <p className="crumbs">Docs <span aria-hidden="true">/</span> Getting started</p>
        <h1>Install the CLI</h1>
        <p className="lede">The Atlas CLI is one binary with no runtime dependencies. Install it with the package manager you already use, or download a signed build.</p>

        <DocHeading id="package">Install with a package manager</DocHeading>
        <CodeBlock tabs={installTabs} />

        <DocHeading id="requirements">Requirements</DocHeading>
        <TableWrap label="Requirements" active={active}>
          <table>
            <thead><tr><th scope="col">Item</th><th scope="col">Minimum</th><th scope="col">Notes</th></tr></thead>
            <tbody>
              <tr><td>Node.js</td><td>20</td><td>Only needed for project builds, not the CLI itself.</td></tr>
              <tr><td>macOS</td><td>13</td><td>Apple silicon and Intel builds.</td></tr>
              <tr><td>Linux</td><td>glibc 2.31</td><td>x86_64 and arm64.</td></tr>
              <tr><td>Windows</td><td>10</td><td>WSL2 recommended for build scripts.</td></tr>
            </tbody>
          </table>
        </TableWrap>

        <DocHeading id="verify-install">Verify the install</DocHeading>
        <CodeBlock lang="shell">
          {"atlas --version\n"}<span className="tok-c"># 2.4.1</span>
        </CodeBlock>

        <div className="note">
          <p><strong>Command not found?</strong> The global bin directory may not be on your <code>PATH</code>. Run <code>npm bin -g</code> and add the printed path to your shell profile, then open a new terminal.</p>
        </div>

        <nav className="pager" aria-label="Guide pagination">
          <a href="#deploy" data-page="deploy" onClick={(event) => onPageLink(event, "deploy")}>
            <span className="pager-dir">← Previous</span>
            <span className="pager-title">Deploy your first app</span>
          </a>
          <a href="#errors" className="next" data-page="errors" onClick={(event) => onPageLink(event, "errors")}>
            <span className="pager-dir">Next →</span>
            <span className="pager-title">Errors</span>
          </a>
        </nav>

        <Helpful />
      </div>

      <Toc items={tocByPage.install} activeId={activeId} onNavigate={onSectionLink} />
    </article>
  );
}
