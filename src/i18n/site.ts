// Personal data in one place. Every TODO here is shown on the site until filled in.
export const site = {
  name: 'Omar Trabulsi',
  email: 'omar.github999@gmail.com', // TODO: domain email, e.g. kontakt@omartrabulsi.de
  github: 'https://github.com/mutabalShawandar',
  linkedin: '', // TODO: LinkedIn URL (link is hidden while empty)
  huggingface: 'https://huggingface.co/omartra999',
  employer: { name: 'Black on White', url: 'https://b-o-w.de/', aiUrl: 'https://b-o-w.de/ki-loesungen/' },
  // Contact form via Web3Forms (free plan). Messages are emailed to the inbox the access key was created with.
  contactForm: {
    endpoint: 'https://api.web3forms.com/submit',
    // TODO: paste your Web3Forms access key (create it at web3forms.com with the inbox that should receive messages).
    // It is meant to be public; while empty, the form falls back to opening the visitor's email app.
    accessKey: '',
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
