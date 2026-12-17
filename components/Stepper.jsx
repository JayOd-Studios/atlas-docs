'use client';

// Adapted from the React Bits Stepper (TS + TW) component for documentation.
// Docs mode keeps every step visible on a vertical numbered rail, with no
// accordion hiding and no wizard chrome. Each step title renders through
// AnchorHeading so it becomes a heading in the table of contents.
import { Children, isValidElement } from 'react';
import AnchorHeading from '@/app/src/components/AnchorHeading.jsx';

export function Step({ children }) {
  return <div className="min-w-0">{children}</div>;
}

function DocsSteps({ children }) {
  const steps = Children.toArray(children).filter(isValidElement);
  return (
    <ol className="doc-steps">
      {steps.map((entry, index) => {
        const { title, id } = entry.props;
        return (
          <li key={id || index} className="doc-step">
            <div className="doc-step-rail" aria-hidden="true">
              <span className="doc-step-num">{index + 1}</span>
            </div>
            <div className="doc-step-body">
              {title ? (
                <AnchorHeading as="h3" id={id} className="doc-step-title">
                  {title}
                </AnchorHeading>
              ) : null}
              {entry.props.children}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Stepper({ children }) {
  return <DocsSteps>{children}</DocsSteps>;
}
