# Setup and Installation Guide

## Quick Start

### Option 1: Docker (Recommended)

1. **Start the application:**
   ```bash
   ./start.sh
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

### Option 2: Manual Setup

#### Backend Setup

1. **Create virtual environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r backend/requirements_minimal.txt
   ```

3. **Start the backend:**
   ```bash
   cd backend
   python main.py
   ```

#### Frontend Setup

1. **Install Node.js dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the frontend:**
   ```bash
   npm start
   ```

## Usage

1. **Upload a CGATS file** (exported from Onyx Graphics)
2. **Adjust smoothing parameters** using the slider (0.1 = detailed, 10.0 = very smooth)
3. **View the curves** before and after smoothing
4. **Download the corrected CGATS file**

## API Endpoints

- `POST /upload` - Upload and parse CGATS file
- `POST /smooth` - Apply smoothing with specified parameters
- `GET /download/{session_id}` - Download processed file
- `GET /health` - Health check

## Features

- ✅ CGATS file parsing (.txt, .cgats formats)
- ✅ Real-time curve smoothing
- ✅ Interactive visualization
- ✅ Before/after comparison
- ✅ Multi-language support (English/Russian)
- ✅ Download processed files
- ✅ Responsive design

## Testing

The application includes a sample CGATS file for testing:
```bash
# Test with sample file
cp sample-cgats.txt ~/Downloads/
# Then upload it through the web interface
```

## Troubleshooting

### Backend Issues
- Ensure Python 3.8+ is installed
- Check if required dependencies are installed
- Verify port 8000 is available

### Frontend Issues
- Ensure Node.js 16+ is installed
- Check if npm dependencies are installed
- Verify port 3000 is available

### Docker Issues
- Ensure Docker and Docker Compose are installed
- Check if ports 3000 and 8000 are available
- Try rebuilding containers: `docker compose up --build`

## Architecture

```
Frontend (React + Tailwind CSS)
    ↓ HTTP API
Backend (FastAPI + Python)
    ↓ File Processing
CGATS Parser → Smoothing → Writer → Download
```

## File Formats Supported

- Input: CGATS files (.txt, .cgats) from Onyx Graphics
- Output: Smoothed CGATS files in the same format
- Fields: SAMPLE_ID, CMYK_C, CMYK_M, CMYK_Y, CMYK_K