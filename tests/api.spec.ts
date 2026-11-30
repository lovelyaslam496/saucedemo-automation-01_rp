
import { test, expect } from '@playwright/test';

// ===== 1. Create an API test file and Verify GET API request


test('Verify GET API request', async ({ request }) => {
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  // Verify status code
  expect(response.status()).toBe(200);

  // Verify successful response
  expect(response.ok()).toBeTruthy();

  // Read response body
  const data = await response.json();

  // Verify response data
  expect(data.id).toBe(1);
  expect(data.userId).toBe(1);
  expect(data.title).toBeTruthy();

  console.log(data);
});


// ===== 2. POST API



test('Verify POST API request', async ({ request }) => {
  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        title: 'Playwright API Testing',
        body: 'Learning API automation',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const data = await response.json();

  expect(data.title).toBe('Playwright API Testing');
  expect(data.body).toBe('Learning API automation');
  expect(data.userId).toBe(1);

  console.log(data);
});

//  Now let's automate the remaining HTTP methods.

// 1. PUT – Update existing data


test('Verify PUT API request', async ({ request }) => {
  const response = await request.put(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        id: 1,
        title: 'Updated Playwright',
        body: 'Updated API testing data',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.title).toBe('Updated Playwright');
  expect(data.body).toBe('Updated API testing data');
});


// 2. PATCH – Partially update data


test('Verify PATCH API request', async ({ request }) => {
  const response = await request.patch(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        title: 'Partially Updated Title'
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.title).toBe('Partially Updated Title');
});


// 3. DELETE – Delete data


test('Verify DELETE API request', async ({ request }) => {
  const response = await request.delete(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
});




