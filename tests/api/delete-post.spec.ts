// Test Case 4 – DELETE API 


import { test, expect } from '@playwright/test';

test('TC_API_04 - Verify DELETE request', async ({ request }) => {

  const response = await request.delete(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);

  expect(response.ok()).toBeTruthy();

  console.log('DELETE API test passed');
});
