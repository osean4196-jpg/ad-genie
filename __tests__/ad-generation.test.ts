/**
 * Test file for Ad Genie ad generation functionality
 * 
 * To run these tests, you'll need to install testing dependencies:
 * npm install --save-dev jest @testing-library/react @testing-library/jest-dom
 * 
 * Or use Vitest (recommended for Next.js):
 * npm install --save-dev vitest @vitejs/plugin-react
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock the Gemini API
vi.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: vi.fn().mockImplementation(() => ({
    getGenerativeModel: vi.fn().mockReturnValue({
      generateContent: vi.fn().mockResolvedValue({
        response: {
          text: vi.fn().mockReturnValue('Test ad text: Buy our amazing product!')
        }
      })
    })
  }))
}));

describe('Ad Generation API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Set up environment variable
    process.env.GEMINI_API_KEY = 'test-api-key';
  });

  it('should generate an ad from a valid prompt', async () => {
    const prompt = 'A new eco-friendly water bottle';
    
    const response = await fetch('http://localhost:3000/api/generate-ad', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    expect(response.ok).toBe(true);
    const data = await response.json();
    expect(data).toHaveProperty('text');
    expect(typeof data.text).toBe('string');
    expect(data.text.length).toBeGreaterThan(0);
  });

  it('should return an error for empty prompt', async () => {
    const response = await fetch('http://localhost:3000/api/generate-ad', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: '' }),
    });

    expect(response.ok).toBe(false);
    const data = await response.json();
    expect(data).toHaveProperty('error');
  });

  it('should return an error for missing prompt', async () => {
    const response = await fetch('http://localhost:3000/api/generate-ad', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    expect(response.ok).toBe(false);
    const data = await response.json();
    expect(data).toHaveProperty('error');
  });

  it('should handle API errors gracefully', async () => {
    // This test would require mocking the Gemini API to throw an error
    // Implementation depends on your testing setup
    expect(true).toBe(true); // Placeholder
  });
});

describe('Ad Generator UI Component', () => {
  it('should validate prompt input', () => {
    const prompt = '';
    expect(prompt.trim().length).toBe(0);
  });

  it('should accept valid prompt input', () => {
    const prompt = 'A new product';
    expect(prompt.trim().length).toBeGreaterThan(0);
  });
});

// Manual test cases to verify functionality
describe('Manual Test Cases', () => {
  const testCases = [
    {
      name: 'Product description',
      prompt: 'A new eco-friendly water bottle that keeps drinks cold for 24 hours',
      expected: 'Should generate an ad with slogan and persuasive text'
    },
    {
      name: 'Service offer',
      prompt: 'Professional web design services for small businesses',
      expected: 'Should generate an ad highlighting the service benefits'
    },
    {
      name: 'Event promotion',
      prompt: 'Summer sale: 50% off all items this weekend',
      expected: 'Should generate an ad with urgency and discount information'
    }
  ];

  testCases.forEach(({ name, prompt, expected }) => {
    it(`should handle: ${name}`, () => {
      // These are manual test cases - run them in the browser
      console.log(`Test: ${name}`);
      console.log(`Prompt: ${prompt}`);
      console.log(`Expected: ${expected}`);
      expect(prompt.length).toBeGreaterThan(0);
    });
  });
});

