//  Test Case 1 – GET API



import { test, expect } from '@playwright/test';

test('TC_API_01 - Verify GET post', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.id).toBe(1);
  expect(data.userId).toBe(1);
  expect(data.title).toBeTruthy();
  expect(data.body).toBeTruthy();

  console.log('GET API test passed');
});
