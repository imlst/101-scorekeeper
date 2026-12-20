export const AVATAR_OPTIONS = [
  'milo',
  'luna',
  'oscar',
  'zoe',
  'archie',
  'nora',
  'felix',
  'ivy',
  'maya',
  'olivia',
  'leo',
  'sam',
  'poppy',
  'jasper',
  'ruby',
  'theo',
];

export function defaultAvatar(index: number) {
  return AVATAR_OPTIONS[index % AVATAR_OPTIONS.length];
}
