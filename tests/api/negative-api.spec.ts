// Test Case 5 – Negative API testing


import { test, expect } from '@playwright/test';

test('TC_API_05 - Verify invalid endpoint', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/invalid'
  );

  expect(response.status()).toBe(404);

  console.log('Negative API test passed');
});
