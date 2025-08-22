"use client";
import React, { useRef, useState } from 'react';
import DrawingCanvas from '@/components/DrawingCanvas';
import ImageUpload from '@/components/ImageUpload';
import { sendDrawingForPrediction, type PredictionResponse } from '@/services/prediction';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [activeTab, setActiveTab] = useState<'draw' | 'upload'>('draw');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handlePredict = async () => {
    let imageData: string;
    
    if (activeTab === 'draw') {
      const canvas = canvasRef.current;
      if (!canvas) {
        setError('Canvas not available');
        return;
      }
      if (!hasDrawn) {
        setError('Please draw something first');
        return;
      }
      imageData = canvas.toDataURL('image/png');
    } else {
      if (!uploadedImage) {
        setError('Please upload an image first');
        return;
      }
      imageData = uploadedImage;
    }
    
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const result = await sendDrawingForPrediction(imageData);
      setPrediction(result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setHasDrawn(false);
        setPrediction(null);
        setError(null);
      }
    }
  };

  const handleImageUpload = (imageData: string) => {
    setUploadedImage(imageData);
    setPrediction(null);
    setError(null);
  };

  const handleImageClear = () => {
    setUploadedImage(null);
    setPrediction(null);
    setError(null);
  };

  const handleTabChange = (tab: 'draw' | 'upload') => {
    setActiveTab(tab);
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <main className="min-h-screen p-6 flex flex-col items-center gap-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            DoodleNet
          </h1>
          <p className="text-gray-300 text-lg">Draw anything and let AI guess what it is!</p>
        </div>

        {/* Main Content */}
        <div className="w-full max-w-5xl flex flex-col items-center gap-6">
          {/* Tab Navigation */}
          <div className="flex bg-white/10 backdrop-blur-sm rounded-2xl p-2 border border-white/20">
            <button
              onClick={() => handleTabChange('draw')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === 'draw'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">✏️</span>
                <span>Draw</span>
              </div>
            </button>
            <button
              onClick={() => handleTabChange('upload')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === 'upload'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">📁</span>
                <span>Upload Image</span>
              </div>
            </button>
          </div>

          {/* Content Container */}
          <div className="relative w-full max-w-4xl">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/20">
              {activeTab === 'draw' ? (
                <>
                  <div className="mb-4 text-center">
                    <h2 className="text-xl font-semibold text-white mb-2">Drawing Canvas</h2>
                    <p className="text-gray-300 text-sm">Click and drag to draw your masterpiece</p>
                  </div>
                  
                  <div className="relative">
                    <DrawingCanvas
                      width={800}
                      height={500}
                      className="border-2 border-cyan-400/50 rounded-xl cursor-crosshair w-full bg-white shadow-inner"
                      ref={canvasRef}
                      onDrawingStart={() => setHasDrawn(true)}
                    />
                    
                    {/* Drawing Instructions Overlay */}
                    {!hasDrawn && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-gray-400 text-center opacity-30">
                          <div className="text-6xl mb-2 animate-pulse">✏️</div>
                          <p className="text-sm">Start drawing here</p>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-4 text-center">
                    <h2 className="text-xl font-semibold text-white mb-2">Image Upload</h2>
                    <p className="text-gray-300 text-sm">Upload an image for AI recognition</p>
                  </div>
                  
                  <ImageUpload
                    onImageUpload={handleImageUpload}
                    onClear={handleImageClear}
                  />
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 flex-wrap justify-center">
            <button
              onClick={handlePredict}
              disabled={isLoading || (activeTab === 'draw' && !hasDrawn) || (activeTab === 'upload' && !uploadedImage)}
              className="group relative px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover-lift"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xl">🤖</span>
                  <span>{activeTab === 'draw' ? 'Guess What I Drew!' : 'Analyze This Image!'}</span>
                </div>
              )}
            </button>
            
            {activeTab === 'draw' ? (
              <button
                onClick={handleClearCanvas}
                className="px-6 py-3 rounded-xl bg-gray-600/50 backdrop-blur-sm text-white font-semibold border border-gray-500/50 hover:bg-gray-600/70 transform hover:scale-105 transition-all duration-200 hover-lift"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">🗑️</span>
                  <span>Clear Canvas</span>
                </div>
              </button>
            ) : (
              <button
                onClick={handleImageClear}
                className="px-6 py-3 rounded-xl bg-gray-600/50 backdrop-blur-sm text-white font-semibold border border-gray-500/50 hover:bg-gray-600/70 transform hover:scale-105 transition-all duration-200 hover-lift"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">🗑️</span>
                  <span>Remove Image</span>
                </div>
              </button>
            )}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="w-full max-w-md animate-in slide-in-from-bottom-4 duration-500">
              <div className="bg-blue-500/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/50">
                                  <div className="text-center space-y-3">
                    <div className="text-4xl mb-2">🧠</div>
                    <h3 className="text-lg font-semibold text-white">AI is thinking...</h3>
                    <p className="text-blue-200 text-sm">
                      {activeTab === 'draw' ? 'Analyzing your masterpiece' : 'Analyzing your image'}
                    </p>
                  </div>
              </div>
            </div>
          )}

          {/* Prediction Results */}
                  {prediction && (
          <div className="w-full max-w-md animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/50 shadow-xl">
              <div className="text-center space-y-3">
                <div className="text-4xl mb-2">🎉</div>
                <h2 className="text-2xl font-bold text-white">
                  I think it&apos;s a{' '}
                  <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                    {prediction.prediction}!
                  </span>
                </h2>
                <p className="text-gray-300 text-sm">
                  {activeTab === 'draw' ? 'Great drawing!' : 'Nice image!'}
                </p>
                <div className="bg-white/10 rounded-lg p-3">
                  <p className="text-gray-300 text-sm mb-1">Confidence Level</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${(prediction.confidence * 100)}%` }}
                      ></div>
                    </div>
                    <span className="text-white font-semibold">
                      {(prediction.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                {/* Show if using mock data */}
                {'note' in prediction && (prediction as PredictionResponse & { note?: string }).note && (
                  <div className="bg-yellow-500/20 rounded-lg p-2 border border-yellow-400/50">
                    <p className="text-yellow-200 text-xs">⚠️ {(prediction as PredictionResponse & { note?: string }).note}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

          {/* Error Message */}
          {error && (
            <div className="w-full max-w-md animate-in slide-in-from-bottom-4 duration-500">
              <div className="bg-red-500/20 backdrop-blur-sm rounded-2xl p-4 border border-red-400/50">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <p className="text-red-200">{error}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-auto pt-8">
          <p>Powered by AI • Built with Next.js & PyTorch</p>
        </footer>
      </main>
    </div>
  );
}
