# User Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Uploading CGATS Files](#uploading-cgats-files)
4. [Adjusting Smoothing Parameters](#adjusting-smoothing-parameters)
5. [Visualizing Results](#visualizing-results)
6. [Downloading Processed Files](#downloading-processed-files)
7. [Understanding Smoothness Levels](#understanding-smoothness-levels)
8. [Best Practices](#best-practices)
9. [Troubleshooting](#troubleshooting)
10. [FAQ](#faq)

---

## Introduction

CGATS Curve Smoother is a professional tool designed for color management specialists working with plotter color profile linearization. The application processes CGATS (Committee for Graphic Arts Technologies Standards) files to eliminate measurement noise and optimize color curves.

### Who Should Use This Tool?

- Color management specialists
- Print production managers
- RIP (Raster Image Processor) operators
- Digital printing technicians
- Anyone working with Onyx Graphics or similar RIP software

### What Problem Does It Solve?

When creating color profiles for plotters, measurement noise can cause:
- Unsmooth gradients
- Banding in prints
- Color inconsistencies
- Poor linearization results

CGATS Curve Smoother eliminates these issues by applying intelligent smoothing algorithms that preserve curve characteristics while removing anomalies.

---

## Getting Started

### Accessing the Application

1. Open your web browser
2. Navigate to `http://localhost:3000` (or your deployment URL)
3. The application interface will load

### Interface Overview

The application consists of several sections:

1. **Header**: Application title, language selector, and About button
2. **Hero Section**: Welcome message with key features and metrics
3. **Upload Section**: Drag-and-drop file upload area
4. **Smoothing Controls**: Parameter adjustment and processing controls
5. **Visualization**: Interactive charts showing before/after curves
6. **Data Table**: Detailed comparison of original and smoothed values
7. **Download Section**: Export processed files

---

## Uploading CGATS Files

### Supported File Formats

- `.txt` - Text-based CGATS files
- `.cgats` - Standard CGATS format files

### Upload Methods

#### Method 1: Drag and Drop

1. Export a CGATS file from your RIP software (e.g., Onyx Graphics)
2. Drag the file from your file manager
3. Drop it onto the upload area in the application
4. The file will be automatically uploaded and parsed

#### Method 2: File Browser

1. Click on the upload area or "Select File" button
2. Browse to your CGATS file location
3. Select the file
4. Click "Open" to upload

### What Happens After Upload?

1. File is validated for correct format
2. CGATS data is parsed
3. Original curve data is displayed in the visualization
4. Smoothing controls become available

---

## Adjusting Smoothing Parameters

### Smoothness Slider

The smoothness parameter controls the strength of the smoothing algorithm:

**Range**: 0.1 to 10.0

**Recommended Values**:
- **0.1 - 0.5**: Very detailed, minimal smoothing
  - Use when: Original data is clean with minimal noise
  - Result: Preserves nearly all original detail
  
- **0.5 - 2.0**: Balanced smoothing (Recommended)
  - Use when: Normal measurement noise present
  - Result: Removes noise while maintaining curve shape
  
- **2.0 - 5.0**: Moderate smoothing
  - Use when: Significant noise or irregularities
  - Result: Smoother curves with some detail loss
  
- **5.0 - 10.0**: Strong smoothing
  - Use when: Extreme noise or creating very smooth gradients
  - Result: Very smooth curves, considerable detail loss

### Applying Smoothing

1. Adjust the smoothness slider to your desired value
2. Click "Apply Smoothing" button
3. Wait for processing (usually < 1 second)
4. Review results in the visualization

### Re-applying with Different Values

You can adjust the smoothness and re-apply multiple times:

1. Change the slider value
2. Click "Apply Smoothing" again
3. The visualization will update with new results
4. Previous smoothed data is replaced

---

## Visualizing Results

### Curve Visualization

The interactive chart displays:

- **Original Curves**: Shown in lighter colors (before smoothing)
- **Smoothed Curves**: Shown in solid colors (after smoothing)
- **Color Channels**: 
  - Cyan (C)
  - Magenta (M)
  - Yellow (Y)
  - Black (K)

### Chart Interactions

- **Hover**: See exact values at any point
- **Legend**: Click to show/hide specific color channels
- **Zoom**: Use mouse wheel to zoom in/out (if supported)
- **Pan**: Drag to move around the chart (if supported)

### Data Table

Below the chart, a detailed table shows:

- Original values for each channel
- Smoothed values for each channel
- Differences between original and smoothed
- Color-coded changes:
  - **Green**: Minor changes (< 1%)
  - **Yellow**: Moderate changes (1-5%)
  - **Red**: Significant changes (> 5%)

---

## Downloading Processed Files

### Download Process

1. After applying smoothing, the Download section appears
2. Click "Download Smoothed File" button
3. File is saved to your default download location
4. Filename: `{original_name}_smoothed.txt`

### Using Downloaded Files

1. Open your RIP software (e.g., Onyx Graphics)
2. Import the downloaded CGATS file
3. Apply to your color profile
4. Test print to verify results

### File Format

Downloaded files maintain the original CGATS format:
- All metadata is preserved
- Only curve values are modified
- Compatible with original RIP software

---

## Understanding Smoothness Levels

### Algorithm Details

The smoothing algorithm uses a moving average approach:

1. **Window Size**: Calculated from smoothness parameter
2. **Kernel**: Gaussian-like weighting for smooth transitions
3. **Edge Handling**: Special treatment for curve endpoints
4. **Preservation**: Maintains monotonicity where appropriate

### Visual Examples

**Original Curve** (noisy data):
```
Values: 0, 10, 8, 12, 20, 18, 22, 30, 28, 32
```

**Smoothness 0.5** (minimal):
```
Values: 0, 10, 9, 11, 20, 19, 21, 30, 29, 32
```

**Smoothness 2.0** (balanced):
```
Values: 0, 9, 10, 14, 19, 20, 24, 29, 30, 32
```

**Smoothness 5.0** (strong):
```
Values: 0, 8, 12, 16, 20, 24, 28, 30, 31, 32
```

---

## Best Practices

### 1. Start Conservative

- Begin with lower smoothness values (0.5-1.0)
- Gradually increase if needed
- Compare results visually

### 2. Check Multiple Channels

- Review all CMYK channels separately
- Ensure smoothing is appropriate for each
- Some channels may need different treatment

### 3. Validate with Test Prints

- Always create test prints after applying smoothed profiles
- Check gradient smoothness
- Verify color accuracy
- Compare with original profile

### 4. Keep Originals

- Always keep original CGATS files
- Test smoothed versions before committing
- Document which smoothness values work best for your setup

### 5. Iterative Approach

- Make small adjustments
- Test results
- Refine parameters based on output
- Build a library of successful settings

### 6. Environmental Consistency

- Use consistent measurement conditions
- Maintain stable media and ink temperatures
- Ensure measurement devices are calibrated

---

## Troubleshooting

### File Upload Fails

**Problem**: Error when uploading file

**Solutions**:
- Verify file is .txt or .cgats format
- Check file is valid CGATS format
- Ensure file size is reasonable (< 10 MB)
- Try renaming file (remove special characters)

### Smoothing Produces Strange Results

**Problem**: Curves look wrong after smoothing

**Solutions**:
- Try lower smoothness value
- Check original data for anomalies
- Verify original file from RIP is correct
- Reset and try different parameters

### Download Not Working

**Problem**: Cannot download processed file

**Solutions**:
- Check browser download settings
- Disable popup blockers
- Try right-click "Save As"
- Ensure sufficient disk space

### Visualization Not Displaying

**Problem**: Charts don't show up

**Solutions**:
- Refresh the page
- Clear browser cache
- Try different browser
- Check JavaScript is enabled

### Language Not Switching

**Problem**: Interface stays in one language

**Solutions**:
- Click language selector again
- Refresh page
- Clear browser cache
- Check browser language settings

---

## FAQ

### Q: Will smoothing affect color accuracy?

A: Minimal smoothing (0.5-1.0) typically improves accuracy by removing measurement noise. Stronger smoothing may alter curves more significantly. Always validate with test prints.

### Q: Can I process multiple files at once?

A: Currently, the application processes one file at a time. Use the Reset button to process a new file.

### Q: Is my data stored on the server?

A: Data is temporarily stored during your session but not permanently saved. For security, process files are cleaned up periodically.

### Q: What RIP software is supported?

A: Any RIP software that exports standard CGATS format files. Tested extensively with Onyx Graphics.

### Q: Can I use this for RGB profiles?

A: Currently, the application is optimized for CMYK color spaces. RGB support may be added in future versions.

### Q: How do I know which smoothness value to use?

A: Start with 1.0 and adjust based on visual inspection. If curves look too noisy, increase. If they look too smooth/lose detail, decrease.

### Q: Can I undo changes?

A: Re-apply smoothing with different parameters, or click Reset to start over with the original file.

### Q: Does this work offline?

A: No, the application requires an internet connection to communicate between frontend and backend.

### Q: Is there a mobile version?

A: The application is responsive and works on tablets, but desktop use is recommended for best experience.

### Q: Can I integrate this into my workflow?

A: Yes! See the API documentation for integration options.

---

## Support

For additional help or to report issues:

1. Check the troubleshooting section
2. Review the API documentation for technical details
3. Consult the developer guide for advanced usage
4. Contact your system administrator

---

**Last Updated**: November 2024
**Version**: 1.0.0
