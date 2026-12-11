// Personal data in one place. Every TODO here is shown on the site until filled in.
export const site = {
  name: 'Omar Trabulsi',
  email: 'omar.github999@gmail.com', // TODO: domain email, e.g. kontakt@omartra.de
  github: 'https://github.com/mutabalShawandar',
  linkedin: '', // TODO: LinkedIn URL (link is hidden while empty)
  getInIt: 'https://www.get-in-it.de/profil/rZ7qT3OsF9IPmNGrjtVeqJsyFOIFAsIN',
  huggingface: 'https://huggingface.co/omartra999',
  employer: { name: 'Black on White', url: 'https://b-o-w.de/', aiUrl: 'https://b-o-w.de/ki-loesungen/' },
  // Contact form via Web3Forms (free plan). Messages are emailed to the inbox the access key was created with.
  contactForm: {
    endpoint: 'https://api.web3forms.com/submit',
    // Public by design: it can only deliver messages to the inbox it was created with.
    accessKey: '61feab76-34a0-4602-b0e6-8c76d54bd0fe',
    processor: 'Web3Forms (web3forms.com)',
  },
  hosting: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA',
  // Impressum (§ 5 DDG). TODO: fill in before going live.
  legal: {
    street: 'Annastr. 35',
    city: '45130 Essen',
    phone: '', // optional; email alone is not enough under § 5 DDG – a second fast contact channel (phone or form) is recommended
  },
};
