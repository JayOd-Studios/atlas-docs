import CodeBlock from "./CodeBlock.jsx";
import DocHeading from "./DocHeading.jsx";
import Helpful from "./Helpful.jsx";
import TableWrap from "./TableWrap.jsx";
import Toc from "./Toc.jsx";
import { tocByPage } from "../data.js";

export default function DeployGuide({
  hidden,
  active,
  activeId,
  onSectionLink,
  onPageLink
}) {
  return (
    <article className="doc" data-article="deploy" id="deploy" hidden={hidden}>
      <div className="doc-body">
        <p className="crumbs">Docs <span aria-hidden="true">/</span> Getting started</p>
        <h1>Deploy your first app</h1>
        <p className="lede">One command ships a build to the region you name, then keeps the previous release live until traffic moves. This guide takes about four minutes from an empty directory.</p>

        <div className="note">
          <p><strong>Before you start.</strong> You need an Atlas account, a project directory with a build script, and Node 20 or newer. Nothing else — no Docker, no config file.</p>
        </div>

        <DocHeading id="prerequisites">Prerequisites</DocHeading>
        <ul>
          <li>Node.js 20 or later — <code>node --version</code> should print <code>v20</code> or higher.</li>
          <li>A project with a build script. Atlas runs it, then uploads the output directory.</li>
          <li>An API token: <code>atlas login</code> stores one in your keychain.</li>
        </ul>

        <DocHeading id="run-deploy">Run the deploy</DocHeading>
        <p>From the project root, name the region you want traffic served from. Atlas uses the nearest region by default if you leave it out.</p>

        <ol className="steps">
          <li>
            <h3>Authenticate once</h3>
            <CodeBlock lang="shell">atlas login</CodeBlock>
          </li>
          <li>
            <h3>Deploy</h3>
            <CodeBlock lang="shell">atlas deploy --region <span className="tok-s">&quot;eu-west&quot;</span> --prod</CodeBlock>
            <p>Add <code>--dry-run</code> to print the change set without shipping it. The flag is safe to use in CI.</p>
          </li>
          <li>
            <h3>Watch traffic move</h3>
            <p>Atlas keeps the previous release at 100% until the new one passes its readiness check, then moves it over in under ten seconds. The old release stays addressable for rollback.</p>
          </li>
        </ol>

        <DocHeading id="flags">Flags</DocHeading>
        <TableWrap label="Flags" active={active}>
          <table>
            <thead><tr><th scope="col">Flag</th><th scope="col">Type</th><th scope="col">Default</th><th scope="col">What it does</th></tr></thead>
            <tbody>
              <tr><td><code>--region</code></td><td>string</td><td>nearest</td><td>Region that serves the deployment.</td></tr>
              <tr><td><code>--prod</code></td><td>boolean</td><td>false</td><td>Promotes the release to production traffic.</td></tr>
              <tr><td><code>--dry-run</code></td><td>boolean</td><td>false</td><td>Prints the change set and exits.</td></tr>
              <tr><td><code>--env</code></td><td>string</td><td>production</td><td>Environment name for scoped variables.</td></tr>
            </tbody>
          </table>
        </TableWrap>

        <DocHeading id="verify">Verify the deployment</DocHeading>
        <p>A successful deploy prints the release ID and the URL. Check the release is live before you point a domain at it:</p>

        <CodeBlock lang="shell">
          {"atlas releases list --limit "}<span className="tok-n">3</span>{"\n\n"}<span className="tok-c"># RELEASE   REGION    STATUS     CREATED</span>{"\nrel_8f21c   eu-west   "}<span className="tok-ok">live</span>{"       12s ago\nrel_71ba0   eu-west   retired    6m ago"}
        </CodeBlock>

        <div className="note ok">
          <p><strong>That is it.</strong> The next guide covers environment variables, previews and rollbacks. If a deploy fails, the error page lists every exit code and what to do about it.</p>
        </div>

        <nav className="pager" aria-label="Guide pagination">
          <a href="#install" data-page="install" onClick={(event) => onPageLink(event, "install")}>
            <span className="pager-dir">← Previous</span>
            <span className="pager-title">Install the CLI</span>
          </a>
          <a href="#errors" className="next" data-page="errors" onClick={(event) => onPageLink(event, "errors")}>
            <span className="pager-dir">Next →</span>
            <span className="pager-title">Errors</span>
          </a>
        </nav>

        <Helpful />
      </div>

      <Toc items={tocByPage.deploy} activeId={activeId} onNavigate={onSectionLink} />
    </article>
  );
}
