# Ad Genie 🪄

An AI-powered advertisement generator built with Next.js and Google's Gemini AI. Create catchy, persuasive ads for your products or offers with just a simple description!

## Features

- ✨ Generate compelling advertisements using AI
- 🖼️ Generate professional ad images using DALL-E 3
- 🎨 Beautiful, modern UI with Tailwind CSS
- 🔒 Secure API key handling (server-side only)
- ⚡ Fast and responsive
- 📋 Copy generated ads to clipboard
- 💾 Download generated images
- 🔐 Optional Google OAuth authentication

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))
- (Optional) An OpenAI API key for image generation ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ad-genie
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
# Google Gemini API Key (REQUIRED for ad text generation)
GEMINI_API_KEY=your_gemini_api_key_here

# OpenAI API Key (OPTIONAL - for image generation)
OPENAI_API_KEY=your_openai_api_key_here

# NextAuth Configuration (OPTIONAL - for authentication)
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (OPTIONAL - for authentication)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

**Important:** 
- Use `GEMINI_API_KEY` (not `NEXT_PUBLIC_GEMINI_API_KEY`) to keep your API key secure on the server
- `OPENAI_API_KEY` is optional - if not provided, image generation will be disabled
- Generate a NextAuth secret with: `openssl rand -base64 32`
- Get Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
- Get OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

6. Navigate to `/ad` to use the Ad Genie, or click the link on the home page

## Usage

1. Go to the Ad Genie page (`/ad`)
2. Enter a description of your product or offer
3. (Optional) Check/uncheck "Generate image with ad" - requires OpenAI API key
4. Click "Generate Ad ✨"
5. View your generated ad text and image
6. Copy the ad text or download the image

### Example Prompts

- "A new eco-friendly water bottle that keeps drinks cold for 24 hours"
- "Professional web design services for small businesses"
- "Summer sale: 50% off all items this weekend"

## Testing

### Manual Testing

Use the provided test script:
```bash
node test-ad-genie.js
```

Make sure your dev server is running first!

### Automated Testing

The project includes test files in `__tests__/`. To run them, install testing dependencies:

```bash
npm install --save-dev vitest @vitejs/plugin-react
```

Then run:
```bash
npm test
```

## Project Structure

```
ad-genie/
├── app/
│   ├── ad/
│   │   └── page.tsx          # Ad generator UI
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts  # NextAuth configuration
│   │   ├── generate-ad/
│   │   │   └── route.ts      # API endpoint for ad generation (text + image)
│   │   └── generate-image/
│   │       └── route.ts      # API endpoint for image generation only
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   └── providers.tsx         # Session provider
├── lib/
│   └── gemini.ts             # Gemini AI utilities (deprecated - use API route)
├── __tests__/
│   └── ad-generation.test.ts # Test file
├── test-ad-genie.js          # Manual test script
└── package.json
```

## Important Notes

- **Image Generation**: Image generation is powered by OpenAI's DALL-E 3. You need an OpenAI API key to use this feature. If you don't have an OpenAI API key, you can still generate ad text without images.

- **API Key Security**: All API keys are handled server-side only through API routes. Never expose your API keys to the client.

- **Error Handling**: The app includes comprehensive error handling for API failures, invalid inputs, and network issues. If image generation fails, the ad text will still be generated.

- **Image Generation Costs**: DALL-E 3 image generation incurs costs per image. Check [OpenAI's pricing](https://openai.com/pricing) for current rates.

## Troubleshooting

### "Missing GEMINI_API_KEY" error
- Make sure you've created a `.env.local` file
- Ensure the variable is named `GEMINI_API_KEY` (not `NEXT_PUBLIC_GEMINI_API_KEY`)
- Restart your dev server after adding environment variables

### API requests failing
- Check your internet connection
- Verify your Gemini API key is valid
- If image generation fails, verify your OpenAI API key is valid and has credits
- Check the browser console for detailed error messages

### Image generation not working
- Make sure `OPENAI_API_KEY` is set in your `.env.local` file
- Verify your OpenAI API key is valid and has available credits
- Check that the "Generate image with ad" checkbox is checked
- Image generation will gracefully fail if the API key is missing - ad text will still be generated

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Google Gemini AI** - AI text generation
- **NextAuth.js** - Authentication (optional)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
