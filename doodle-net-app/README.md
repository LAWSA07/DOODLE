# DoodleNet: AI-Powered Interactive Doodling Application

A full-stack web application that uses machine learning to recognize hand-drawn doodles in real-time. Built with Next.js, FastAPI, and PyTorch, featuring an animated bubble trail drawing experience.

## 🎨 Features

- **Interactive Drawing Canvas**: Draw with animated bubble trails that follow your cursor
- **Real-time AI Prediction**: Get instant predictions of what you've drawn
- **Responsive Design**: Works on desktop and mobile devices
- **Serverless Architecture**: Deployed on Vercel with automatic scaling

## 🏗️ Architecture

### Frontend (Next.js)
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Drawing**: Custom HTML5 Canvas with particle system
- **State Management**: React hooks (useState, useRef, useCallback)

### Backend (FastAPI + PyTorch)
- **API Framework**: FastAPI with automatic OpenAPI documentation
- **ML Framework**: PyTorch for model inference
- **Deployment**: Vercel Serverless Functions

### Data Flow
1. User draws on canvas → Particle animation system
2. Canvas converted to base64 PNG → Next.js API route
3. Next.js proxies request → Python FastAPI function
4. PyTorch model processes image → Returns prediction + confidence
5. Result displayed to user with celebratory feedback

## 📁 Project Structure

```
doodle-net-app/
├── api/                          # Python FastAPI backend
│   ├── index.py                  # Main FastAPI application
│   ├── requirements.txt          # Python dependencies
│   └── model/                    # PyTorch model files
│       └── best.pt              # Trained model weights
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── api/                  # Next.js API routes
│   │   │   ├── predict/          # Proxy to Python backend
│   │   │   └── py/               # Health check endpoint
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Main page component
│   ├── components/               # React components
│   │   └── DrawingCanvas.tsx     # Interactive drawing canvas
│   ├── hooks/                    # Custom React hooks
│   │   └── useDrawingCanvas.ts   # Canvas drawing logic
│   ├── lib/                      # Utility libraries
│   │   └── particle.ts           # Particle system for animations
│   └── services/                 # API service functions
│       └── prediction.ts         # Prediction API client
├── public/                       # Static assets
├── vercel.json                   # Vercel deployment config
└── package.json                  # Node.js dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Python 3.8+
- Git

### Local Development

1. **Clone and Install Dependencies**
   ```bash
   cd doodle-net-app
   npm install
   ```

2. **Set Up Python Environment**
   ```bash
   # Create virtual environment
   python -m venv venv
   
   # Activate (Windows)
   venv\Scripts\activate
   
   # Install Python dependencies
   pip install -r api/requirements.txt
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Python API: http://localhost:3000/api/py/health

### Model Setup

The application expects a PyTorch model file at `api/model/best.pt`. The model should:

- Accept 28x28 grayscale images
- Output 10 class predictions
- Use the following class order: `["cat", "car", "tree", "house", "dog", "fish", "sun", "flower", "boat", "bird"]`

## 🎯 Usage

1. **Drawing**: Click and drag on the canvas to draw with animated bubbles
2. **Prediction**: Click "Guess What I Drew!" to get AI prediction
3. **Clear**: Use the clear button to start over

## 🚀 Deployment

### Vercel Deployment

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Initial DoodleNet deployment"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Connect your Git repository to Vercel
   - Vercel will automatically detect the Next.js project
   - The Python backend will be deployed as serverless functions

3. **Environment Variables** (Optional)
   - `PYTHON_API_URL`: Override the default Python API URL

### Deployment Architecture

- **Frontend**: Next.js static generation and server-side rendering
- **Backend**: FastAPI deployed as Vercel Serverless Functions
- **Model**: PyTorch model loaded at cold start, cached in memory
- **Scaling**: Automatic scaling based on demand

## 🔧 Configuration

### Vercel Configuration (`vercel.json`)
```json
{
  "version": 2,
  "builds": [
    { "src": "api/index.py", "use": "@vercel/python" },
    { "src": "package.json", "use": "@vercel/next" }
  ],
  "routes": [
    { "src": "/api/py/(.*)", "dest": "api/index.py" },
    { "src": "/(.*)", "dest": "/" }
  ]
}
```

### Model Configuration
- Update `class_names` in `api/index.py` to match your model's classes
- Modify `DoodleClassifier` architecture to match your trained model
- Adjust preprocessing in `ModelManager.preprocess_image()` if needed

## 🎨 Customization

### Drawing Animation
- Modify `Particle` class in `src/lib/particle.ts` for different visual effects
- Adjust particle lifespan, size, and movement in the constructor
- Change colors and opacity for different themes

### UI Styling
- Update Tailwind classes in components for different designs
- Modify `globals.css` for custom CSS
- Add new UI components using the existing pattern

### API Endpoints
- Add new endpoints in `api/index.py` for additional functionality
- Extend the proxy pattern in `src/app/api/` for new routes

## 🐛 Troubleshooting

### Common Issues

1. **Model Loading Errors**
   - Ensure `best.pt` exists in `api/model/`
   - Check model architecture matches `DoodleClassifier`
   - Verify class names match training data

2. **Build Failures**
   - Run `npm run build` to check for TypeScript errors
   - Ensure all dependencies are installed
   - Check Python requirements are compatible

3. **API Errors**
   - Verify Python function is accessible at `/api/py/health`
   - Check environment variables are set correctly
   - Review Vercel function logs for Python errors

### Development Tips

- Use `npm run dev` for local development with hot reload
- Check browser console for frontend errors
- Monitor Vercel function logs for backend issues
- Test API endpoints directly with tools like Postman

## 📈 Performance

### Optimization Features
- **Model Caching**: PyTorch model loaded once at startup
- **Image Compression**: Base64 PNG format for efficient transmission
- **Particle Cleanup**: Automatic cleanup of expired particles
- **RequestAnimationFrame**: Smooth 60fps animations

### Monitoring
- Vercel Analytics for frontend performance
- Function execution time monitoring
- Error tracking and alerting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Next.js, FastAPI, and PyTorch
- Deployed on Vercel
- Inspired by creative coding and AI art communities
