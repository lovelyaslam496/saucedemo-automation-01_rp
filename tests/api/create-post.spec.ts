// Test Case 2 – POST API


import { test, expect } from '@playwright/test';

test('TC_API_02 - Verify POST request', async ({ request }) => {

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        title: 'QA Automation',
        body: 'Playwright API Testing',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const data = await response.json();

  expect(data.title).toBe('QA Automation');
  expect(data.body).toBe('Playwright API Testing');
  expect(data.userId).toBe(1);

  console.log('POST API test passed');
});




