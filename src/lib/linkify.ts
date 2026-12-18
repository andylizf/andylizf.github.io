// Prose on this site is stored as plain strings (bio, news, service). Rather than
// hand-wrapping every mention in an <a>, name the entities once here and let the
// renderer link them.
export const entityLinks: Record<string, string> = {
  // People
  'Tri Dao': 'https://tridao.me/',
  'Ravi Netravali': 'https://www.cs.princeton.edu/~ravian/',

  // Places
  'Princeton University': 'https://www.princeton.edu/',
  'UC Berkeley Sky Computing Lab': 'https://sky.cs.berkeley.edu/',
  'Sky Computing Lab': 'https://sky.cs.berkeley.edu/',
  'UC Berkeley': 'https://www.berkeley.edu/',

  // Projects
  ArtRL: 'https://artrl.ai/',
  SkyNomad: 'https://arxiv.org/abs/2601.06520',
  SkyWalker: 'https://arxiv.org/abs/2505.24095',
  EvoX: 'https://arxiv.org/abs/2602.23413',
  LEANN: 'https://github.com/StarTrail-org/LEANN',
  PixelRAG: 'https://github.com/StarTrail-org/PixelRAG',
  FrontierCS: 'https://frontier-cs.org',
  SkyPilot: 'https://github.com/skypilot-org/skypilot',
  'open-daytona': 'https://github.com/andylizf/open-daytona',
  nonstop: 'https://github.com/andylizf/nonstop',
  'okcheese.com': 'https://okcheese.com',

  // Venues
  'NSDI 2027': 'https://www.usenix.org/conference/nsdi27',
  'MLSys 2026': 'https://mlsys.org/Conferences/2026',
  'ICML 2026': 'https://icml.cc/Conferences/2026',
  'EuroSys 2026': 'https://2026.eurosys.org/',
  "OSDI '25": 'https://www.usenix.org/conference/osdi25',
  "USENIX ATC '25": 'https://www.usenix.org/conference/atc25',
  "ACM SIGOPS ATC '26": 'https://atc.sigops.org/2026/',
  "MLSys '26": 'https://mlsys.org/Conferences/2026',
};

export type LinkPart = { text: string; url?: string };

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const pattern = new RegExp(
  `(${Object.keys(entityLinks)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|')})`,
  'g',
);

export function linkify(text: string): LinkPart[] {
  const linked = new Set<string>();
  return text
    .split(pattern)
    .filter((part) => part !== '')
    .map((part) => {
      const url = entityLinks[part];
      if (!url || linked.has(part)) return { text: part };
      linked.add(part);
      return { text: part, url };
    });
}
