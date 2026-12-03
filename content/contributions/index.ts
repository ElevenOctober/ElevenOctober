type ContributionLink = {
  label: string
  href: string
}

type ContributionRecord = {
  articleId: string
  articleDate?: string
  title: string
  project: string
  summary: string
  status: string
  links: ContributionLink[]
}

export const contributions: ContributionRecord[] = [
  {
    articleId: 'BLG-003',
    articleDate: '2026-10-26',
    title: 'What Is My Pico W Connected To?',
    project: 'Adafruit CircuitPython',
    summary: 'Proposed the first Pico W `wifi.radio.ap_info` implementation in PR #11625. That proposal closed without merge; Adafruit’s later merged PR #11646, authored by Mikey Sklar, credited the same approach and added connected-network details plus related fixes.',
    status: 'Original PR #11625 closed without merge. Credited follow-up PR #11646 merged into CircuitPython.',
    links: [
      { label: 'Original PR #11625', href: 'https://github.com/adafruit/circuitpython/pull/11625' },
      { label: 'Merged follow-up #11646', href: 'https://github.com/adafruit/circuitpython/pull/11646' },
      { label: 'Eleven October record 11O-001', href: 'https://github.com/ElevenOctober/11O-001-circuitpythonPicoWifi' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/what-is-my-pico-w-connected-to' },
    ],
  },
  {
    articleId: 'BLG-004',
    articleDate: '2026-11-23',
    title: 'Pairing a CircuitPython Version with Its Board ID in Circup',
    project: 'Adafruit Circup',
    summary: 'Fixed manual `--cpy-version` and `--board-id` overrides so Circup passes the pair together to its backend, preventing compatibility checks from misreading the version on local device paths.',
    status: 'PR #294 merged into Adafruit’s Circup repository.',
    links: [
      { label: 'Merged PR #294', href: 'https://github.com/adafruit/circup/pull/294' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/pairing-a-circuitpython-version-with-its-board-id-in-circup' },
    ],
  },
  {
    articleId: 'BLG-005',
    articleDate: '2026-11-23',
    title: 'Making Circup’s Terminal Colors Clearer on Dark Backgrounds',
    project: 'Adafruit Circup',
    summary: 'Changed existing red and green CLI messages to ANSI bright variants for better visibility in dark terminal themes. The resulting contrast still depends on each terminal’s palette.',
    status: 'PR #293 merged into Adafruit’s Circup repository.',
    links: [
      { label: 'Merged PR #293', href: 'https://github.com/adafruit/circup/pull/293' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/making-circup-s-terminal-colors-clearer-on-dark-backgrounds' },
    ],
  },
  {
    articleId: 'BLG-006',
    articleDate: '2026-11-23',
    title: 'A Safe, Confirmed Way to Clear Circup’s Local Cache',
    project: 'Adafruit Circup',
    summary: 'Added the boardless `circup clear-cache` command. It asks before removing downloaded bundles and local Circup settings, updates the README CLI help, and tests that the help example stays synchronized.',
    status: 'PR #292 merged into Adafruit’s Circup repository on 16 November 2026. Build CI / test passed.',
    links: [
      { label: 'Merged PR #292', href: 'https://github.com/adafruit/circup/pull/292' },
      { label: 'Personal record', href: 'https://github.com/shaxntanu/11O-007-circupClearCache' },
      { label: 'Eleven October record', href: 'https://github.com/ElevenOctober/11O-007-circupClearCache' },
      { label: 'Merge commit', href: 'https://github.com/adafruit/circup/commit/9dbb3c017d88f75ce87072c7c7f3e45bf27f99ba' },
      { label: 'CI run', href: 'https://github.com/adafruit/circup/actions/runs/43895838326' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/a-safe-confirmed-way-to-clear-circup-s-local-cache' },
    ],
  },
  {
    articleId: 'BLG-007',
    articleDate: '2026-11-23',
    title: 'Tracking Progress in Long CircuitPython Library Updates',
    project: 'Adafruit Circup',
    summary: 'Added a current/total counter to multi-library updates so long runs show their position in the list, including when earlier items are skipped or fail.',
    status: 'PR #291 merged into Adafruit’s Circup repository.',
    links: [
      { label: 'Merged PR #291', href: 'https://github.com/adafruit/circup/pull/291' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/tracking-progress-in-long-circuitpython-library-updates' },
    ],
  },
  {
    articleId: 'BLG-008',
    title: 'When a CircuitPython Module Becomes a Package: Fixing Circup Updates',
    project: 'Adafruit Circup',
    summary: 'Handles an installed single-file module changing into a package directory through both disk and Web Workflow backends, with regression coverage for the migration.',
    status: 'PR #290 is open and under review as of 1 December 2026.',
    links: [
      { label: 'Open PR #290', href: 'https://github.com/adafruit/circup/pull/290' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/when-a-circuitpython-module-becomes-a-package-fixing-circup-updates' },
    ],
  },
  {
    articleId: 'BLG-009',
    articleDate: '2026-12-03',
    title: 'Closing SD Card Files Before CircuitPython Resets the Bus',
    project: 'Adafruit CircuitPython',
    summary: 'Proposed a related shutdown-ordering change in PR #11647, which closed without merge. The later merged PR #12017 by Mikey Sklar flags FAT file wrappers for early finalization so open SD-card files can close before their bus resets.',
    status: 'PR #11647 closed without merge. PR #12017 by Mikey Sklar merged into Adafruit CircuitPython on 3 December 2026.',
    links: [
      { label: 'Original PR #11647', href: 'https://github.com/adafruit/circuitpython/pull/11647' },
      { label: 'Merged PR #12017', href: 'https://github.com/adafruit/circuitpython/pull/12017' },
      { label: 'Issue #11562', href: 'https://github.com/adafruit/circuitpython/issues/11562' },
      { label: 'Article', href: 'https://shaxntanu.hashnode.dev/closing-sd-card-files-before-circuitpython-resets-the-bus' },
    ],
  },
]
