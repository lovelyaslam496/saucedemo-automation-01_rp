// Test Case 3 – PUT API


import { test, expect } from '@playwright/test';

test('TC_API_03 - Verify PUT request', async ({ request }) => {

  const response = await request.put(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        id: 1,
        title: 'Updated QA Project',
        body: 'Updated API testing',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.title).toBe('Updated QA Project');

  console.log('PUT API test passed');
});
