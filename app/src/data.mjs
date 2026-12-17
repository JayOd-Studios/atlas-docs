// Single source of truth for Atlas Docs.
// Every command, flag, region, error code and exit code shown on the site comes
// from this file, and scripts/build-search-index.mjs reads it at build time.

export const SITE = {
  name: "Atlas Docs",
  product: "Atlas",
  version: "2.4.1",
  repo: "https://github.com/JayOd-Studios/atlas-docs",
  branch: "main",
  basePath: "/atlas-docs"
};

export const REGIONS = [
  {
    code: "eu-west",
    id: "region-eu-west",
    location: "Western Europe",
    note: "Used in the examples in these docs."
  },
  {
    code: "us-east",
    id: "region-us-east",
    location: "Eastern United States",
    note: "—"
  },
  {
    code: "ap-southeast",
    id: "region-ap-southeast",
    location: "Southeast Asia",
    note: "—"
  }
];

export const FLAGS = [
  {
    name: "--region",
    anchor: "flag-region",
    type: "string",
    defaultValue: "nearest",
    description: "Region that serves the deployment.",
    link: { href: "/regions/", label: "Regions" }
  },
  {
    name: "--prod",
    anchor: "flag-prod",
    type: "boolean",
    defaultValue: "false",
    description: "Promotes the release to production traffic."
  },
  {
    name: "--dry-run",
    anchor: "flag-dry-run",
    type: "boolean",
    defaultValue: "false",
    description: "Prints the change set and exits without shipping the build."
  },
  {
    name: "--env",
    anchor: "flag-env",
    type: "string",
    defaultValue: "production",
    description: "Environment name for scoped variables.",
    link: { href: "/environments/", label: "Environment variables" }
  }
];

export const ERRORS = [
  {
    code: "ATL-401",
    id: "atl-401",
    means: "Missing or expired token.",
    fix: "Run `atlas login` again. Tokens last 30 days."
  },
  {
    code: "ATL-409",
    id: "atl-409",
    means: "A deploy is already in progress.",
    fix: "Wait for the in-progress deploy to finish, then run the command again."
  },
  {
    code: "ATL-422",
    id: "atl-422",
    means: "The build output directory is missing or empty.",
    fix: "Check the build script, and that `dist/` exists after it runs."
  },
  {
    code: "ATL-429",
    id: "atl-429",
    means: "Rate limit reached.",
    fix: "Back off using the `Retry-After` header. Limit is 60 deploys an hour."
  },
  {
    code: "ATL-503",
    id: "atl-503",
    means: "Region unavailable.",
    fix: "Retry once, then deploy to another region from the Regions reference.",
    link: { href: "/regions/", label: "Regions reference" }
  }
];

export const EXIT_CODES = [
  { code: "0", meaning: "Success — release is live." },
  { code: "1", meaning: "Build failed. Read the build log, not the JSON body." },
  { code: "2", meaning: "Invalid flags or invalid configuration." },
  { code: "3", meaning: "Authentication failure." }
];

export const COMMANDS = {
  node: "node --version",
  login: "atlas login",
  version: "atlas --version",
  deploy: 'atlas deploy --region "eu-west" --prod',
  dryRun: 'atlas deploy --region "eu-west" --prod --dry-run',
  releases: "atlas releases list --limit 3",
  preview: 'atlas deploy --region "eu-west" --env preview',
  regionExample: 'atlas deploy --region "us-east" --prod',
  install: {
    npm: "npm install --global @atlas/cli",
    pnpm: "pnpm add --global @atlas/cli",
    bun: "bun add --global @atlas/cli"
  }
};

export const ERROR_BODY = `{
  "error": {
    "code": "ATL-422",
    "message": "No build output found at dist/.",
    "requestId": "req_9c41d2"
  }
}`;

export const OUTPUTS = {
  version: "2.4.1",
  deploy: [
    "Build complete in 14.2s",
    "Uploaded 128 files to eu-west",
    "Created release rel_8f21c",
    "URL https://quiet-otter.atlas.run",
    "Running readiness check",
    "GET https://quiet-otter.atlas.run/health -> 200 OK",
    "Traffic moved: rel_71ba0 100% -> rel_8f21c 100%",
    "Live: https://quiet-otter.atlas.run"
  ],
  dryRun: [
    "Build complete in 14.6s",
    "Dry run: no files uploaded, no traffic moved",
    "Would create a release in eu-west for production (--prod)",
    "Would check https://quiet-otter.atlas.run/health -> 200 OK before moving traffic"
  ],
  releases: [
    "# RELEASE   REGION    STATUS     CREATED",
    "rel_8f21c   eu-west   live       12s ago",
    "rel_71ba0   eu-west   retired    6m ago"
  ]
};

export const PAGES = [
  {
    slug: "install",
    route: "/install/",
    title: "Install the CLI",
    titleId: "install-cli",
    navLabel: "Install the CLI",
    group: "Getting started",
    groupId: "getting-started",
    crumbGroup: "Getting started",
    lede:
      "The Atlas CLI is one binary with no runtime dependencies. Install it with the package manager you already use.",
    description:
      "Install the Atlas CLI with npm, pnpm or bun, check the requirements and verify the install.",
    readingTime: "2 min read",
    updated: "December 10, 2026",
    updatedISO: "2026-12-10",
    source: "app/src/pages/InstallPage.jsx",
    prev: null,
    next: "deploy",
    toc: [
      { id: "package", label: "Install with a package manager" },
      { id: "requirements", label: "Requirements" },
      { id: "verify-install", label: "Verify the install" }
    ]
  },
  {
    slug: "deploy",
    route: "/",
    title: "Deploy your first app",
    titleId: "deploy-your-first-app",
    navLabel: "Deploy your first app",
    group: "Getting started",
    groupId: "getting-started",
    crumbGroup: "Getting started",
    lede:
      "One command ships a build to the region you name, then keeps the previous release live until traffic moves. This guide takes about four minutes from an empty directory.",
    description:
      "Deploy a build to the region you name in one command: prerequisites, flags, expected output and how to verify the release.",
    readingTime: "4 min read",
    updated: "December 16, 2026",
    updatedISO: "2026-12-16",
    source: "app/src/pages/DeployPage.jsx",
    prev: "install",
    next: "environments",
    toc: [
      { id: "prerequisites", label: "Prerequisites" },
      { id: "run-deploy", label: "Run the deploy" },
      { id: "authenticate", label: "Authenticate", depth: 3, parent: "run-deploy" },
      { id: "deploy", label: "Deploy", depth: 3, parent: "run-deploy" },
      { id: "watch-traffic-move", label: "Watch traffic move", depth: 3, parent: "run-deploy" },
      { id: "flags", label: "Flags" },
      { id: "verify", label: "Verify the deployment" }
    ]
  },
  {
    slug: "environments",
    route: "/environments/",
    title: "Environment variables, previews and rollbacks",
    titleId: "environment-variables-previews-and-rollbacks",
    navLabel: "Environment variables, previews and rollbacks",
    group: "Guides",
    groupId: "guides",
    crumbGroup: "Guides",
    lede:
      "Every deploy reads variables from the environment you name. Previews keep production traffic on the current release, and the release it replaces stays addressable for rollback.",
    description:
      "Scope variables with --env, ship previews without --prod, and understand how released traffic moves and rolls back.",
    readingTime: "3 min read",
    updated: "December 15, 2026",
    updatedISO: "2026-12-15",
    source: "app/src/pages/EnvironmentsPage.jsx",
    prev: "deploy",
    next: "regions",
    toc: [
      { id: "environment-variables", label: "Environment variables" },
      { id: "previews", label: "Previews" },
      { id: "rollbacks", label: "Rollbacks" }
    ]
  },
  {
    slug: "regions",
    route: "/regions/",
    title: "Regions",
    titleId: "regions",
    navLabel: "Regions",
    group: "Guides",
    groupId: "guides",
    crumbGroup: "Guides",
    lede:
      "Atlas serves each deployment from one region. Name it with --region, or let Atlas use the nearest region.",
    description:
      "Available Atlas regions, how to choose one with --region, and what happens when the nearest region is used.",
    readingTime: "2 min read",
    updated: "December 8, 2026",
    updatedISO: "2026-12-08",
    source: "app/src/pages/RegionsPage.jsx",
    prev: "environments",
    next: "errors",
    toc: [
      { id: "available-regions", label: "Available regions" },
      { id: "choose-a-region", label: "Choose a region" }
    ]
  },
  {
    slug: "errors",
    route: "/errors/",
    title: "Errors",
    titleId: "errors",
    navLabel: "Errors",
    group: "Errors",
    groupId: "errors",
    crumbGroup: "Reference",
    lede:
      "Every failed request returns a JSON body with a code, a message and a request ID. Fix the cause using the table below; quote the request ID if you open a support ticket.",
    description:
      "Atlas API error codes, the JSON error body, CLI exit codes and retry guidance.",
    readingTime: "3 min read",
    updated: "December 16, 2026",
    updatedISO: "2026-12-16",
    source: "app/src/pages/ErrorsPage.jsx",
    prev: "regions",
    next: null,
    toc: [
      { id: "response", label: "The error body" },
      { id: "codes", label: "Error codes" },
      { id: "exit-codes", label: "CLI exit codes" }
    ]
  }
];

export const NAV_GROUPS = [
  {
    id: "getting-started",
    label: "Getting started",
    items: [
      { label: "Install the CLI", href: "/install/" },
      { label: "Deploy your first app", href: "/" }
    ]
  },
  {
    id: "guides",
    label: "Guides",
    items: [
      { label: "Environment variables, previews and rollbacks", href: "/environments/" },
      { label: "Regions", href: "/regions/" }
    ]
  },
  {
    id: "reference",
    label: "Reference",
    items: [
      { label: "CLI flags", href: "/#flags" },
      { label: "CLI exit codes", href: "/errors/#exit-codes" }
    ]
  },
  {
    id: "errors",
    label: "Errors",
    items: [
      { label: "Errors", href: "/errors/" },
      { label: "Error codes", href: "/errors/#codes" }
    ]
  }
];

export const SUGGESTED_PAGES = ["deploy", "install", "errors", "regions"];

// Commands that appear in the docs and must be searchable by name, flag or tool.
export const SEARCH_COMMANDS = [
  { code: COMMANDS.login, slug: "deploy", headingId: "authenticate" },
  { code: COMMANDS.deploy, slug: "deploy", headingId: "deploy" },
  { code: COMMANDS.dryRun, slug: "deploy", headingId: "deploy" },
  { code: COMMANDS.node, slug: "deploy", headingId: "prerequisites" },
  { code: COMMANDS.releases, slug: "deploy", headingId: "verify" },
  { code: COMMANDS.install.npm, slug: "install", headingId: "package" },
  { code: COMMANDS.install.pnpm, slug: "install", headingId: "package" },
  { code: COMMANDS.install.bun, slug: "install", headingId: "package" },
  { code: COMMANDS.version, slug: "install", headingId: "verify-install" },
  { code: COMMANDS.preview, slug: "environments", headingId: "previews" },
  { code: COMMANDS.regionExample, slug: "regions", headingId: "choose-a-region" }
];

export function getPage(slug) {
  return PAGES.find((page) => page.slug === slug);
}
