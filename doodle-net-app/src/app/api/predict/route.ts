import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { imageData } = body ?? {};
    if (!imageData || typeof imageData !== 'string') {
      return NextResponse.json({ detail: 'No image data provided.' }, { status: 400 });
    }

    // Try to use the real Python model first
    const configuredUrl = process.env.PYTHON_API_URL;
    let targetUrl = configuredUrl;
    
    if (!targetUrl) {
      // For local development, point to the Python server on port 8000
      targetUrl = 'http://localhost:8000/api/py/predict';
    }

    try {
      // Try to call the real Python model
      const pythonResponse = await axios.post(targetUrl, { imageData });
      return NextResponse.json(pythonResponse.data as unknown, { status: 200 });
    } catch (pythonError) {
      console.log('Python model not available, falling back to mock data');
      
      // Fallback to mock data if Python model fails
      const mockPredictions = ['cat', 'car', 'tree', 'house', 'dog', 'fish', 'sun', 'flower', 'boat', 'bird'];
      const randomPrediction = mockPredictions[Math.floor(Math.random() * mockPredictions.length)];
      const confidence = 0.7 + Math.random() * 0.3; // 70-100% confidence
      
      return NextResponse.json({
        prediction: randomPrediction,
        confidence: confidence,
        note: 'Using mock data - Python model not available'
      });
    }
  } catch (error: unknown) {
    let message = 'An internal server error occurred.';
    let status = 500;
    if (axios.isAxiosError(error) && error.response) {
      const data = error.response.data as { detail?: string } | string | undefined;
      if (typeof data === 'string') {
        message = data;
      } else if (data && typeof data === 'object' && 'detail' in data && data.detail) {
        message = (data as { detail: string }).detail;
      }
      status = error.response.status ?? status;
    } else {
      console.error('Proxy Error:', error);
    }
    return NextResponse.json({ detail: message }, { status });
  }
}


