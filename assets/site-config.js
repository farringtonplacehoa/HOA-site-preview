// Single source of truth for Farrington Place HOA links, contact info, dues, and board data.
// Edit this file when links, address, board leadership, or annual dues figures change.
// Loaded before assets/site.js on every page (works on GitHub Pages with no build step).
const HOA_CONFIG = {
  name: 'Farrington Place HOA',
  location: 'Kettering',
  email: 'farringtonplacehoa@gmail.com',

  links: {
    pay: 'https://app.hoamessenger.com/payment/hoa/8d1695fa-709b-4e2f-bb6c-1b1f711aa5ea',
    signup: 'https://www.hoamessenger.com/hoa-messenger-resident-sign-up',
    cityConstruction: 'https://www.ketteringoh.org/residential-construction/',
    cityGuides: 'https://www.ketteringoh.org/do-i-need-a-permit/',
  },

  // City of Kettering Planning & Development (permits and exterior rules).
  city: {
    phone: '937-296-2441',
    email: 'kettpnd@ketteringoh.org',
  },

  // Budget/dues letter for this year are still coming; the note hides itself
  // once dues.year reaches it. Remove or bump when the new dues are set.
  upcomingDuesYear: 2027,

  mailingAddress: {
    org: 'Farrington Place HOA',
    line1: 'PO Box 20506',
    line2: 'USPS Dabel Branch, 1490 Forrer Blvd',
    cityStateZip: 'Dayton, OH 45420-9998',
    singleLine: 'Farrington Place HOA, PO Box 20506, USPS Dabel Branch, 1490 Forrer Blvd, Dayton, OH 45420-9998',
  },

  parcels: 113,

  dues: {
    year: 2026,
    amountUsd: 120,
    dueMonth: 7,
    dueDay: 31,
    lateFeeUsd: 10,
    lateFeeAfterMonth: 8,
    lateFeeAfterDay: 31,
  },

  payment: {
    methods: ['messenger', 'check', 'bank'],
    // HOA Messenger adds these fees to the resident's online payment.
    messengerFees: {
      cardPercent: 3.9,
      cardFixedUsd: 3.75,
      echeckPercent: 1.9,
      echeckFixedUsd: 3.75,
    },
  },

  annualLetter: {
    dateISO: '2026-06-11',
  },

  leadership: {
    names: 'Tim White & Josh Edem',
    members: [
      { name: 'Josh Edem', roleKey: 'coPresident' },
      { name: 'Tim White', roleKey: 'coPresident' },
    ],
  },
};

if (typeof window !== 'undefined') {
  window.HOA_CONFIG = HOA_CONFIG;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HOA_CONFIG;
}
