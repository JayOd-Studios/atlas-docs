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
import { COMMANDS, REGIONS } from "../data.mjs";
import AnchorHeading from "../components/AnchorHeading.jsx";
import Callout from "../components/Callout.jsx";
import CodeBlock from "../components/CodeBlock.jsx";

export default async function RegionsPage() {
  const exampleHtml = await highlight(COMMANDS.regionExample, "shell");

  return (
    <>
      <AnchorHeading as="h2" id="available-regions">
        Available regions
      </AnchorHeading>
      <p>
        Atlas deploys to three regions. Each region is identified by its code;
        commands and release listings use the code.
      </p>
      <div className="table-wrap">
        <Table className="doc-table" aria-label="Atlas regions">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Region</TableHead>
              <TableHead scope="col">Location</TableHead>
              <TableHead scope="col">Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {REGIONS.map((region) => (
              <TableRow key={region.code} id={region.id}>
                <TableCell data-label="Region">
                  <code>{region.code}</code>
                </TableCell>
                <TableCell data-label="Location">{region.location}</TableCell>
                <TableCell data-label="Notes">{region.note}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AnchorHeading as="h2" id="choose-a-region">
        Choose a region
      </AnchorHeading>
      <p>
        Pass the region code with <code>--region</code>:
      </p>
      <CodeBlock
        html={exampleHtml}
        code={COMMANDS.regionExample}
        label="shell"
      />
      <p>
        The release is built and served from that region, and{" "}
        <code>atlas releases list</code> shows the region next to the release.
      </p>
      <p>
        If you leave <code>--region</code> out, Atlas uses the nearest region;
        the default in the <Link href="/#flags">flags table</Link> is{" "}
        <code>nearest</code>.
      </p>

      <Callout title="Region unavailable">
        <p>
          If a region cannot accept the deploy, the request fails with{" "}
          <code>ATL-503</code>. Retry once, then deploy to another region from
          the table above. The <Link href="/errors/#atl-503">ATL-503 entry</Link>{" "}
          in Errors lists the fix.
        </p>
      </Callout>
    </>
  );
}
