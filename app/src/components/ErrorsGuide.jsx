import CodeBlock from "./CodeBlock.jsx";
import DocHeading from "./DocHeading.jsx";
import Helpful from "./Helpful.jsx";
import TableWrap from "./TableWrap.jsx";
import Toc from "./Toc.jsx";
import { tocByPage } from "../data.js";

export default function ErrorsGuide({
  hidden,
  active,
  activeId,
  onSectionLink,
  onPageLink
}) {
  return (
    <article className="doc" data-article="errors" id="errors" hidden={hidden}>
      <div className="doc-body">
        <p className="crumbs">Docs <span aria-hidden="true">/</span> API reference</p>
        <h1>Errors</h1>
        <p className="lede">Every failed request returns a JSON body with a code, a message and a request ID. Fix the cause using the table below; quote the request ID if you open a support ticket.</p>

        <DocHeading id="response">The error body</DocHeading>
        <CodeBlock lang="json">
          {"{\n  "}<span className="tok-k">&quot;error&quot;</span>{": {\n    "}<span className="tok-k">&quot;code&quot;</span>{": "}<span className="tok-s">&quot;ATL-422&quot;</span>{",\n    "}<span className="tok-k">&quot;message&quot;</span>{": "}<span className="tok-s">&quot;No build output found at dist/.&quot;</span>{",\n    "}<span className="tok-k">&quot;requestId&quot;</span>{": "}<span className="tok-s">&quot;req_9c41d2&quot;</span>{"\n  }\n}"}
        </CodeBlock>

        <DocHeading id="codes">Error codes</DocHeading>
        <TableWrap label="Error codes" active={active}>
          <table>
            <thead><tr><th scope="col">Code</th><th scope="col">Means</th><th scope="col">Fix</th></tr></thead>
            <tbody>
              <tr><td><code>ATL-401</code></td><td>Missing or expired token.</td><td>Run <code>atlas login</code> again. Tokens last 30 days.</td></tr>
              <tr><td><code>ATL-409</code></td><td>A deploy is already in progress.</td><td>Wait for it to finish, or pass <code>--force</code> to supersede it.</td></tr>
              <tr><td><code>ATL-422</code></td><td>The build output directory is missing or empty.</td><td>Check the build script, and that <code>dist/</code> exists after it runs.</td></tr>
              <tr><td><code>ATL-429</code></td><td>Rate limit reached.</td><td>Back off using the <code>Retry-After</code> header. Limit is 60 deploys an hour.</td></tr>
              <tr><td><code>ATL-503</code></td><td>Region unavailable.</td><td>Retry once, then deploy to another region.</td></tr>
            </tbody>
          </table>
        </TableWrap>

        <DocHeading id="exit-codes">CLI exit codes</DocHeading>
        <p>Scripts can branch on these without parsing output:</p>
        <TableWrap label="CLI exit codes" active={active}>
          <table>
            <thead><tr><th scope="col">Exit</th><th scope="col">Meaning</th></tr></thead>
            <tbody>
              <tr><td><code>0</code></td><td>Success — release is live.</td></tr>
              <tr><td><code>1</code></td><td>Build failed. Read the build log, not the JSON body.</td></tr>
              <tr><td><code>2</code></td><td>Invalid flags or missing config.</td></tr>
              <tr><td><code>3</code></td><td>Authentication failure.</td></tr>
            </tbody>
          </table>
        </TableWrap>

        <div className="note">
          <p><strong>A note on retries.</strong> Retry only <code>ATL-503</code> and <code>ATL-429</code>, and only with a fresh request ID. Retrying a <code>ATL-422</code> just burns your rate limit — the build output will still be missing.</p>
        </div>

        <nav className="pager" aria-label="Guide pagination">
          <a href="#deploy" data-page="deploy" onClick={(event) => onPageLink(event, "deploy")}>
            <span className="pager-dir">← Previous</span>
            <span className="pager-title">Deploy your first app</span>
          </a>
          <a href="#install" className="next" data-page="install" onClick={(event) => onPageLink(event, "install")}>
            <span className="pager-dir">Next →</span>
            <span className="pager-title">Install the CLI</span>
          </a>
        </nav>

        <Helpful />
      </div>

      <Toc items={tocByPage.errors} activeId={activeId} onNavigate={onSectionLink} />
    </article>
  );
}
