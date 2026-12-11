module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'content',
        'assets',
        'style',
        'refactor',
        'perf',
        'a11y',
        'seo',
        'test',
        'docs',
        'chore',
        'ci',
        'revert',
      ],
    ],
    'header-max-length': [2, 'always', 72],
  },
};
