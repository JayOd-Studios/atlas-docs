import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { highlight } from "../highlight.js";
import { ERROR_BODY, ERRORS, EXIT_CODES } from "../data.mjs";
import AnchorHeading from "../components/AnchorHeading.jsx";
import Callout from "../components/Callout.jsx";
import CodeBlock from "../components/CodeBlock.jsx";
import RichText from "../components/RichText.jsx";

export default async function ErrorsPage() {
  const bodyHtml = await highlight(ERROR_BODY, "json");

  return (
    <>
      <AnchorHeading as="h2" id="response">
        The error body
      </AnchorHeading>
      <p>
        Every failed request returns a JSON body with a code, a message and a
        request ID. Here is a typical <code>ATL-422</code> response:
      </p>
      <CodeBlock html={bodyHtml} code={ERROR_BODY} label="json" />

      <AnchorHeading as="h2" id="codes">
        Error codes
      </AnchorHeading>
      <p>
        Each code has its own anchor, for example <code>#atl-401</code>, so you
        can link straight to the fix.
      </p>
      <div className="table-wrap">
        <Table className="doc-table" aria-label="Atlas error codes">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Code</TableHead>
              <TableHead scope="col">Means</TableHead>
              <TableHead scope="col">Fix</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ERRORS.map((error) => (
              <TableRow key={error.code} id={error.id}>
                <TableCell data-label="Code">
                  <code>{error.code}</code>
                </TableCell>
                <TableCell data-label="Means">{error.means}</TableCell>
                <TableCell data-label="Fix">
                  <RichText text={error.fix} />
                  {error.link ? (
                    <>
                      {" "}
                      <Link href={error.link.href}>{error.link.label}</Link>
                    </>
                  ) : null}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AnchorHeading as="h2" id="exit-codes">
        CLI exit codes
      </AnchorHeading>
      <p>
        Scripts can branch on these without parsing output. The exit code is
        what the <code>atlas</code> process returns to your shell.
      </p>
      <div className="table-wrap">
        <Table className="doc-table" aria-label="Atlas CLI exit codes">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Exit</TableHead>
              <TableHead scope="col">Meaning</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {EXIT_CODES.map((item) => (
              <TableRow key={item.code}>
                <TableCell data-label="Exit">
                  <code>{item.code}</code>
                </TableCell>
                <TableCell data-label="Meaning">{item.meaning}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Callout title="A note on retries">
        <p>
          Retry only <code>ATL-503</code> and <code>ATL-429</code>, and only
          with a fresh request ID. Retrying an <code>ATL-422</code> just burns
          your rate limit — the build output will still be missing.
        </p>
      </Callout>
    </>
  );
}
