export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'account',
        'aens',
        'aepp',
        'chain',
        'channel',
        'compiler',
        'contract',
        'middleware',
        'deps',
        'deps-dev',
        'node',
        'oracle',
        'release',
        'tx-builder',
        'wallet',
      ],
    ],
  },
  ignores: [
    // squash-merged release PRs are titled "Release vX.Y.Z" on master
    (message) => /^Release v\d+\.\d+\.\d+/.test(message),
    (message) =>
      /(^Bumps \[.+]\(.+\) from .+ to .+\.$|Signed-off-by: dependabot\[bot\])/m.test(message),
  ],
};
