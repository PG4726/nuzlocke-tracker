// config.js: where this copy of the tracker keeps its runs.
// On your own computer: in a file, through server.js. On the website: in Supabase.
// The key below is meant to be public. It only lets someone ask; the rules in
// supabase/migrations decide what they get, and that is nothing without signing in.
const CLOUD = ['localhost', '127.0.0.1'].includes(location.hostname) ? null : {
  url: 'https://bnidoeeqkhqdjrbmjlno.supabase.co',
  key: 'sb_publishable_zFWaUUE9W6C0pIkfSTFqBQ_pJqsVSeQ',
};

// The owner's Buy Me a Coffee page, such as https://buymeacoffee.com/name. Empty: no link is shown.
const COFFEE_URL = '';
