import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { FLAGS } from "../data.mjs";
import RichText from "./RichText.jsx";

export default function FlagsTable() {
  return (
    <div className="table-wrap">
      <Table className="doc-table flags-table" aria-label="Flags accepted by atlas deploy">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Flag</TableHead>
            <TableHead scope="col">Type</TableHead>
            <TableHead scope="col">Default</TableHead>
            <TableHead scope="col">Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {FLAGS.map((flag) => (
            <TableRow key={flag.name} id={flag.anchor} className="flag-row">
              <TableCell data-label="Flag" className="flag-cell">
                <a className="flag-link" href={`#${flag.anchor}`}>
                  <code>{flag.name}</code>
                </a>
              </TableCell>
              <TableCell data-label="Type">{flag.type}</TableCell>
              <TableCell data-label="Default">
                <code>{flag.defaultValue}</code>
              </TableCell>
              <TableCell data-label="Description">
                <RichText text={flag.description} />
                {flag.link ? (
                  <>
                    {" "}
                    <Link href={flag.link.href}>{flag.link.label}</Link>
                  </>
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
