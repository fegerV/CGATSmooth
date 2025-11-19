#!/bin/bash

echo "🎨 CGATS Curve Smoother - Demo Script"
echo "===================================="
echo ""

echo "This demo will show you how to use the CGATS Curve Smoother:"
echo ""
echo "1. 📁 What is a CGATS file?"
echo "   - CGATS is a standard format for color measurement data"
echo "   - Used in plotter color profile linearization"
echo "   - Exported from Onyx Graphics software"
echo ""

echo "2. 📊 Sample CGATS file structure:"
head -15 sample-cgats.txt | sed 's/^/   /'
echo "   ... (continues with more data rows)"
echo ""

echo "3. 🔄 What our service does:"
echo "   - Parses the CGATS file"
echo "   - Applies curve smoothing algorithms"
echo "   - Removes anomalies and smooths transitions"
echo "   - Generates corrected CGATS file"
echo ""

echo "4. 🚀 To start the service:"
echo "   ./start.sh"
echo ""

echo "5. 🌐 Access the web interface:"
echo "   Open http://localhost:3000 in your browser"
echo ""

echo "6. 📋 Quick workflow:"
echo "   a) Upload your CGATS file"
echo "   b) Adjust smoothing level (0.1-10.0)"
echo "   c) Preview the changes"
echo "   d) Download the corrected file"
echo ""

echo "7. 🎯 Sample file ready:"
echo "   The file 'sample-cgats.txt' is included for testing"
echo ""

echo "Ready to smooth some curves? 🚀"