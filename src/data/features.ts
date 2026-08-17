/**
 * The trust section: things Nolagmind deliberately does not do.
 *
 * There used to be a `features` array here too — a twelve-card "what else it
 * does" grid. It was removed on purpose. A capability worth mentioning belongs
 * inside the section that already covers it (daily notes with the note types,
 * batch editing with the search bar, backlinks with the graph); anything that
 * fits nowhere is not a reason anyone downloads the app, and it now lives in
 * the changelog instead of padding the homepage.
 */
export const antiFeatures = [
  {
    title: 'No account',
    description: 'Nothing to sign up for, sign in to, or lose access to.',
  },
  {
    title: 'No cloud',
    description: 'Your vault is a folder on your disk. Sync it yourself, or do not.',
  },
  {
    title: 'No AI',
    description: 'No assistant, no autocomplete, no model. Nothing is sent anywhere.',
  },
  {
    title: 'No telemetry',
    description: 'No analytics, no crash reporting, no usage tracking.',
  },
  {
    title: 'No plugins to configure',
    description: 'Nothing to install first, and nothing to break on the next update.',
  },
  {
    title: 'No lock-in',
    description: 'Plain Markdown. If you leave, you already have every file.',
  },
];
