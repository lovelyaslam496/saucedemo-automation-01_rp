// 1. API Headers

// Practical 1: Test API with headers


import { test, expect } from '@playwright/test';

test('Verify API request with headers', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      headers: {
        'Accept': 'application/json'
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.id).toBe(1);

  console.log(data);
});


//  2. Query Parameters

// Practical 2: Test query parameters


test('Verify API query parameters', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts',
    {
      params: {
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.length).toBeGreaterThan(0);

  for (const post of data) {
    expect(post.userId).toBe(1);
  }

  console.log('Total posts:', data.length);
});


// 3. Authentication

// Practical 3: Basic Authentication example


test('Verify Basic Authentication API', async ({ request }) => {
  const response = await request.get(
    'https://httpbin.org/basic-auth/testuser/testpass',
    {
      headers: {
        Authorization: 'Basic ' +
          Buffer.from('testuser:testpass').toString('base64')
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.authenticated).toBe(true);
  expect(data.user).toBe('testuser');

  console.log(data);
});
  

// 4. Response validation

// Practical 4: Validate response fields



test('Verify API response fields', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data).toHaveProperty('id');
  expect(data).toHaveProperty('title');
  expect(data).toHaveProperty('body');
  expect(data).toHaveProperty('userId');

  expect(typeof data.id).toBe('number');
  expect(typeof data.title).toBe('string');
  expect(typeof data.body).toBe('string');

  console.log('Response validation successful');
});
