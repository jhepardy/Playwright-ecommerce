export type TestUser = {
  email: string;
  password: string;
};

export function uniqueUser(prefix = 'pw'): TestUser {
  const runId = process.env.GITHUB_RUN_ID ?? Date.now().toString();
  const worker = process.env.TEST_WORKER_INDEX ?? '0';
  const nonce = Math.random().toString(36).slice(2, 8);

  return {
    email: `${prefix}.${runId}.${worker}.${nonce}@example.com`,
    password: process.env.TEST_USER_PASSWORD ?? 'Password123!',
  };
}

export function configuredUser(): TestUser | null {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  if (!email || !password) return null;
  return { email, password };
}
