export const order = ["deploy", "install", "errors"];

export const titles = {
  deploy: "Deploy your first app — Atlas Docs",
  install: "Install the CLI — Atlas Docs",
  errors: "Errors — Atlas Docs"
};

export const topNav = [
  { label: "Guides", page: "deploy", primary: true },
  { label: "API reference", page: "errors", primary: true },
  { label: "Changelog", page: "errors" }
];

export const navGroups = [
  {
    label: "Getting started",
    links: [
      { label: "Deploy your first app", page: "deploy", primary: true },
      { label: "Install the CLI", page: "install", primary: true }
    ]
  },
  {
    label: "Guides",
    links: [
      { label: "Regions", page: "deploy" },
      { label: "Environment variables", page: "deploy" },
      { label: "Custom domains", page: "deploy" },
      { label: "Webhooks", page: "deploy" }
    ]
  },
  {
    label: "API reference",
    links: [
      { label: "atlas.deploy()", page: "deploy" },
      { label: "Errors", page: "errors", primary: true },
      { label: "Rate limits", page: "errors" }
    ]
  },
  {
    label: "More",
    links: [
      { label: "Changelog", page: "errors" },
      { label: "Status", page: "errors" }
    ]
  }
];

export const tocByPage = {
  deploy: [
    { id: "prerequisites", label: "Prerequisites" },
    { id: "run-deploy", label: "Run the deploy" },
    { id: "flags", label: "Flags" },
    { id: "verify", label: "Verify the deployment" }
  ],
  install: [
    { id: "package", label: "Install with a package manager" },
    { id: "requirements", label: "Requirements" },
    { id: "verify-install", label: "Verify the install" }
  ],
  errors: [
    { id: "response", label: "The error body" },
    { id: "codes", label: "Error codes" },
    { id: "exit-codes", label: "CLI exit codes" }
  ]
};

export const sectionPage = {
  prerequisites: "deploy",
  "run-deploy": "deploy",
  flags: "deploy",
  verify: "deploy",
  package: "install",
  requirements: "install",
  "verify-install": "install",
  response: "errors",
  codes: "errors",
  "exit-codes": "errors"
};

export function pageFromHash() {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash.replace("#", "");
  return order.includes(hash) ? hash : null;
}
