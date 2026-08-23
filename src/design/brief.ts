/**
 * Dark Space — living design brief.
 * Copy and screens should follow this. Change it here when the product changes.
 */
export const brief = {
  name: 'Dark Space',
  promise:
    'A practice space for people who have been through darkness and are still fighting. Direct tools. Small circles. No sunshine theater.',
  not: [
    'Not therapy.',
    'Not a medical device.',
    'Not for emergencies.',
    'Not a cute wellness buddy.',
    'Not a public feed.',
  ],
  voice: {
    register: 'stern-kind, dry humour, on your side',
    never: ['cute', 'mascots', 'roasting the user', 'forced positivity'],
    humour: 'gallows and human; if it would not land in a kitchen at 2am, it does not ship',
  },
  visual: {
    field: 'near-black void',
    type: 'serif display, system body, almost no illustration',
    accent: 'ember on iron',
  },
  spine: [
    'Threshold',
    'Check-in',
    'Journal (private)',
    'Practices',
    'Crisis',
    'Circles (cap 8, no likes)',
  ],
} as const;
