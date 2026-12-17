import { ScriptCopyBtn } from "@/components/magicui/script-copy-btn";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { highlight } from "../highlight.js";
import { COMMANDS, OUTPUTS } from "../data.mjs";
import AnchorHeading from "../components/AnchorHeading.jsx";
import Callout from "../components/Callout.jsx";
import CodeBlock from "../components/CodeBlock.jsx";

const REQUIREMENTS = [
  {
    item: "Node.js",
    minimum: "20",
    notes: "Only needed for project builds, not the CLI itself."
  },
  { item: "macOS", minimum: "13", notes: "Apple silicon and Intel builds." },
  { item: "Linux", minimum: "glibc 2.31", notes: "x86_64 and arm64." },
  { item: "Windows", minimum: "10", notes: "WSL2 recommended for build scripts." }
];

export default async function InstallPage() {
  const [npmHtml, pnpmHtml, bunHtml, versionHtml, versionOutHtml] =
    await Promise.all([
      highlight(COMMANDS.install.npm, "shell"),
      highlight(COMMANDS.install.pnpm, "shell"),
      highlight(COMMANDS.install.bun, "shell"),
      highlight(COMMANDS.version, "shell"),
      highlight(OUTPUTS.version, "output")
    ]);

  const items = [
    { id: "npm", label: "npm", command: COMMANDS.install.npm, html: npmHtml },
    { id: "pnpm", label: "pnpm", command: COMMANDS.install.pnpm, html: pnpmHtml },
    { id: "bun", label: "bun", command: COMMANDS.install.bun, html: bunHtml }
  ];

  return (
    <>
      <AnchorHeading as="h2" id="package">
        Install with a package manager
      </AnchorHeading>
      <p>
        Pick the package manager you already use. Each tab has one copy button
        that copies the exact command for that manager.
      </p>
      <ScriptCopyBtn items={items} />

      <AnchorHeading as="h2" id="requirements">
        Requirements
      </AnchorHeading>
      <div className="table-wrap">
        <Table className="doc-table" aria-label="Atlas CLI requirements">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Item</TableHead>
              <TableHead scope="col">Minimum</TableHead>
              <TableHead scope="col">Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {REQUIREMENTS.map((requirement) => (
              <TableRow key={requirement.item}>
                <TableCell data-label="Item">{requirement.item}</TableCell>
                <TableCell data-label="Minimum">
                  <code>{requirement.minimum}</code>
                </TableCell>
                <TableCell data-label="Notes">{requirement.notes}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AnchorHeading as="h2" id="verify-install">
        Verify the install
      </AnchorHeading>
      <p>
        Run the version check. It should print <code>2.4.1</code>:
      </p>
      <CodeBlock html={versionHtml} code={COMMANDS.version} label="shell" />
      <CodeBlock html={versionOutHtml} code={OUTPUTS.version} label="output" />

      <Callout title="Command not found?">
        <p>
          The global bin directory may not be on your <code>PATH</code>. Run{" "}
          <code>npm config get prefix</code> to find where npm installs global
          binaries, add its <code>bin</code> subdirectory to your shell profile,
          then open a new terminal.
        </p>
      </Callout>
    </>
  );
}
