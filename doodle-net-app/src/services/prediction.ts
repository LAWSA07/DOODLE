import axios from 'axios';

export type PredictionResponse = {
  prediction: string;
  confidence: number;
};

export async function sendDrawingForPrediction(imageData: string): Promise<PredictionResponse> {
  try {
    const response = await axios.post('/api/predict', { imageData });
    return response.data as PredictionResponse;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const data = error.response?.data as { detail?: string } | string | undefined;
      const detail = typeof data === 'string' ? data : data?.detail ?? error.message;
      throw new Error(detail ?? 'Failed to get prediction.');
    }
    throw new Error('An unexpected error occurred.');
  }
}


