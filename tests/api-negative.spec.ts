// Practical 1 – Invalid API endpoint


import { test, expect } from '@playwright/test';

test('Verify invalid API endpoint', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/invalidendpoint'
  );

  expect(response.status()).toBe(404);

  console.log('Status:', response.status());
});



// Practical 2 – Invalid resource ID


test('Verify invalid post ID', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/999999'
  );

  expect(response.status()).toBe(404);

  const data = await response.json();

  expect(data).toEqual({});
});


// Practical 3 – Missing request data


test('Verify POST with missing fields', async ({ request }) => {
  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {}
    }
  );

  expect(response.status()).toBe(201);

  const data = await response.json();

  expect(data.id).toBe(101);
});


//