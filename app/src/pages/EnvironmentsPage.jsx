import Link from "next/link";

import { highlight } from "../highlight.js";
import { COMMANDS, OUTPUTS } from "../data.mjs";
import AnchorHeading from "../components/AnchorHeading.jsx";
import Callout from "../components/Callout.jsx";
import CodeBlock from "../components/CodeBlock.jsx";

export default async function EnvironmentsPage() {
  const [previewHtml, releasesHtml, releasesOutHtml] = await Promise.all([
    highlight(COMMANDS.preview, "shell"),
    highlight(COMMANDS.releases, "shell"),
    highlight(OUTPUTS.releases.join("\n"), "output")
  ]);

  return (
    <>
      <AnchorHeading as="h2" id="environment-variables">
        Environment variables
      </AnchorHeading>
      <p>
        Each environment has its own set of variables. A build reads only the
        variables from the environment named by <code>--env</code>, which
        defaults to <code>production</code>.
      </p>
      <p>Scope a deploy to a different environment by naming it:</p>
      <CodeBlock html={previewHtml} code={COMMANDS.preview} label="shell" />
      <p>
        This builds with the variables for the <code>preview</code> environment.
        Because <code>--prod</code> is left out, the result is a preview release
        and not a production promotion.
      </p>

      <AnchorHeading as="h2" id="previews">
        Previews
      </AnchorHeading>
      <p>
        A deploy without <code>--prod</code> ships a preview release. Production
        traffic stays on the release that is live now, so a preview cannot
        replace what readers see until you deploy with <code>--prod</code>.
      </p>
      <p>
        The flags are the same ones the deploy guide uses;{" "}
        <Link href="/#flags">the flags table</Link> lists{" "}
        <code>--prod</code> and <code>--env</code> with their defaults.
      </p>

      <AnchorHeading as="h2" id="rollbacks">
        Rollbacks
      </AnchorHeading>
      <p>
        Atlas moves production traffic to a new release only after its readiness
        check passes. The release it replaces is marked <code>retired</code> and
        stays addressable for rollback — it is not deleted when traffic moves.
      </p>
      <p>
        List releases to see which one is live and which one is still
        addressable:
      </p>
      <CodeBlock html={releasesHtml} code={COMMANDS.releases} label="shell" />
      <CodeBlock
        html={releasesOutHtml}
        code={OUTPUTS.releases.join("\n")}
        label="output"
      />
      <p>
        Here <code>rel_8f21c</code> is live and <code>rel_71ba0</code> is
        retired. A retired release keeps its release ID and stays addressable
        for rollback.
      </p>

      <Callout title="Before you ship">
        <p>
          Variables are read when the build runs. If an environment&apos;s
          variables change, deploy again with the same <code>--env</code> so the
          release is built with the new values.
        </p>
      </Callout>
    </>
  );
}
