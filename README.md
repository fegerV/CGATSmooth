# CGATS Curve Smoother

A comprehensive web service for smoothing CGATS curves used in plotter color profile linearization, similar to Curve 3 software.

## Features

- 📁 CGATS file upload and parsing
- 📊 Interactive curve visualization
- 🎛️ Real-time smoothing parameter adjustment
- 🔄 Before/after comparison with highlighted changes
- 💾 Download corrected CGATS files
- 🌍 Multi-language support (English/Russian)
- 📱 Responsive design

## Tech Stack

- **Frontend**: React + Recharts + Tailwind CSS
- **Backend**: FastAPI (Python) + SciPy/NumPy
- **Deployment**: Docker Compose

## Quick Start

```bash
# Start the application
./start.sh

# Development mode
./dev.sh
```

## Project Structure

```
cgats-smoother/
├── backend/                  # FastAPI backend
│   ├── main.py               # Main FastAPI application
│   ├── parser.py             # CGATS file parser
│   ├── smoothing.py          # Curve smoothing algorithms
│   ├── writer.py             # CGATS file writer
│   └── requirements.txt      # Python dependencies
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── locales/         # Translation files
│   │   └── App.js           # Main React component
│   └── package.json         # Node.js dependencies
├── docker-compose.yml        # Docker Compose configuration
└── README.md                 # This file
```

## API Endpoints

- `POST /upload` - Upload and process CGATS file
- `POST /smooth` - Update smoothing parameters
- `GET /download/{filename}` - Download processed file
- `GET /health` - Health check

## Usage

1. Upload a CGATS file exported from Onyx Graphics
2. Adjust smoothing parameters using the slider
3. Visualize curves before and after smoothing
4. Download the corrected CGATS file