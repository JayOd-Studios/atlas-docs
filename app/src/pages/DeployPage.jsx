import Link from "next/link";
import { Check } from "lucide-react";

import Stepper, { Step } from "@/components/Stepper.jsx";
import { CodeComparison } from "@/components/ui/code-comparison";
import { highlight } from "../highlight.js";
import { COMMANDS, OUTPUTS } from "../data.mjs";
import AnchorHeading from "../components/AnchorHeading.jsx";
import Callout from "../components/Callout.jsx";
import CodeBlock from "../components/CodeBlock.jsx";
import DeployTerminal from "../components/DeployTerminal.jsx";
import FlagsTable from "../components/FlagsTable.jsx";
import TrafficDiagram from "../components/TrafficDiagram.jsx";

function CheckMark() {
  return (
    <span className="check-icon" aria-hidden="true">
      <Check size={13} strokeWidth={2.6} />
    </span>
  );
}

export default async function DeployPage() {
  const [
    nodeHtml,
    loginHtml,
    deployHtml,
    dryRunHtml,
    releasesHtml,
    releasesOutHtml,
    dryRunOutHtml,
    deployOutHtml
  ] = await Promise.all([
    highlight(COMMANDS.node, "shell"),
    highlight(COMMANDS.login, "shell"),
    highlight(COMMANDS.deploy, "shell"),
    highlight(COMMANDS.dryRun, "shell"),
    highlight(COMMANDS.releases, "shell"),
    highlight(OUTPUTS.releases.join("\n"), "output"),
    highlight(OUTPUTS.dryRun.join("\n"), "output"),
    highlight(OUTPUTS.deploy.join("\n"), "output")
  ]);

  return (
    <>
      <Callout title="Before you start">
        <p>
          You need an Atlas account, a project directory with a build script, and
          Node 20 or newer. Nothing else — no Docker, no config file.
        </p>
      </Callout>

      <AnchorHeading as="h2" id="prerequisites">
        Prerequisites
      </AnchorHeading>
      <ul className="checklist">
        <li>
          <CheckMark />
          <div className="check-body">
            <p>
              <strong>Node.js 20 or later.</strong> Check your version with the
              command below; it should print <code>v20</code> or higher.
            </p>
            <CodeBlock html={nodeHtml} code={COMMANDS.node} label="shell" />
          </div>
        </li>
        <li>
          <CheckMark />
          <div className="check-body">
            <p>
              <strong>A project with a build script.</strong> Atlas runs it, then
              uploads the output directory.
            </p>
          </div>
        </li>
        <li>
          <CheckMark />
          <div className="check-body">
            <p>
              <strong>An Atlas account.</strong> Run <code>atlas login</code> once;
              step 1 below stores an API token in your keychain.
            </p>
          </div>
        </li>
      </ul>

      <AnchorHeading as="h2" id="run-deploy">
        Run the deploy
      </AnchorHeading>
      <p>
        From the project root, name the region you want traffic served from.
        Atlas uses the nearest region by default if you leave it out. The
        available regions are listed in the{" "}
        <Link href="/regions/">Regions reference</Link>.
      </p>

      <Stepper mode="docs">
        <Step title="Authenticate" id="authenticate">
          <p>
            Sign in once. <code>atlas login</code> stores an API token in your
            keychain; later deploys reuse it.
          </p>
          <CodeBlock html={loginHtml} code={COMMANDS.login} label="shell" />
        </Step>

        <Step title="Deploy" id="deploy">
          <p>Run the deploy from the project root:</p>
          <CodeBlock html={deployHtml} code={COMMANDS.deploy} label="shell" />
          <DeployTerminal lines={OUTPUTS.deploy} />

          <p>
            Add <code>--dry-run</code> to print the change set without shipping
            the build. It is safe to run in CI.
          </p>
          <CodeBlock html={dryRunHtml} code={COMMANDS.dryRun} label="shell" />
          <CodeComparison
            beforeHtml={dryRunOutHtml}
            beforeCode={OUTPUTS.dryRun.join("\n")}
            afterHtml={deployOutHtml}
            afterCode={OUTPUTS.deploy.join("\n")}
          />
        </Step>

        <Step title="Watch traffic move" id="watch-traffic-move">
          <p>
            Atlas keeps the previous release at 100% until the new one passes
            its readiness check, then moves traffic over in under ten seconds.
            The old release stays addressable for rollback.
          </p>
          <TrafficDiagram />
        </Step>
      </Stepper>

      <AnchorHeading as="h2" id="flags">
        Flags
      </AnchorHeading>
      <p>
        <code>atlas deploy</code> accepts four flags. Every row has a direct
        anchor, such as <code>#flag-dry-run</code>.
      </p>
      <FlagsTable />

      <AnchorHeading as="h2" id="verify">
        Verify the deployment
      </AnchorHeading>
      <p>
        A successful deploy prints the release ID and the URL. Check the release
        is live before you point a domain at it:
      </p>
      <CodeBlock html={releasesHtml} code={COMMANDS.releases} label="shell" />
      <CodeBlock
        html={releasesOutHtml}
        code={OUTPUTS.releases.join("\n")}
        label="output"
      />
      <p>
        The list shows the same two releases the traffic move described:{" "}
        <code>rel_8f21c</code> is live in <code>eu-west</code>, and{" "}
        <code>rel_71ba0</code> is retired but still addressable.
      </p>

      <Callout tone="success" title="That is it">
        <p>
          The next guide covers{" "}
          <Link href="/environments/">
            environment variables, previews and rollbacks
          </Link>
          . If a deploy fails, <Link href="/errors/">Errors</Link> lists every
          error code and <Link href="/errors/#exit-codes">CLI exit code</Link>.
        </p>
      </Callout>
    </>
  );
}
