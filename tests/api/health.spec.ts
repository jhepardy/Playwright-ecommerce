import { expect, test } from '../support/fixtures';

test.describe('API health', () => {
  test('returns a healthy response', async ({ api }) => {
    const body = await api.health();

    expect(body).toMatchObject({
      success: true,
      data: { status: 'ok' },
    });
  });
});
