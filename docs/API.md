# API Documentation

## Base URL
```
http://localhost:8000
```

## Endpoints

### 1. Health Check

**GET** `/health`

Check if the API is running.

**Response**
```json
{
  "status": "healthy",
  "message": "CGATS Curve Smoother API is running"
}
```

**Status Codes**
- `200`: Service is healthy

---

### 2. Upload CGATS File

**POST** `/upload`

Upload and parse a CGATS file.

**Request**
- Content-Type: `multipart/form-data`
- Body: Form data with file field

**Parameters**
| Name | Type | Required | Description |
|------|------|----------|-------------|
| file | File | Yes | CGATS file (.txt or .cgats format) |

**Response**
```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "data": [
    {
      "SAMPLE_ID": "1",
      "CMYK_C": "0.00",
      "CMYK_M": "0.00",
      "CMYK_Y": "0.00",
      "CMYK_K": "0.00"
    }
  ],
  "message": "File uploaded and parsed successfully"
}
```

**Error Responses**
```json
{
  "detail": "File must be .txt or .cgats format"
}
```

**Status Codes**
- `200`: File uploaded and parsed successfully
- `400`: Invalid file format
- `500`: Error parsing CGATS file

---

### 3. Apply Smoothing

**POST** `/smooth`

Apply smoothing algorithm to uploaded data.

**Request**
- Content-Type: `application/json`

**Body**
```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "smoothness": 1.0
}
```

**Parameters**
| Name | Type | Required | Description |
|------|------|----------|-------------|
| session_id | string | Yes | Session ID from upload response |
| smoothness | float | Yes | Smoothness level (0.1 - 10.0) |

**Smoothness Scale**
- `0.1 - 0.5`: Very detailed, minimal smoothing
- `0.5 - 2.0`: Balanced smoothing (recommended)
- `2.0 - 5.0`: Moderate smoothing
- `5.0 - 10.0`: Strong smoothing

**Response**
```json
{
  "smoothed_data": [
    {
      "SAMPLE_ID": "1",
      "CMYK_C": "0.00",
      "CMYK_M": "0.00",
      "CMYK_Y": "0.00",
      "CMYK_K": "0.00"
    }
  ],
  "smoothness": 1.0,
  "output_filename": "sample_smoothed.txt",
  "message": "Smoothing applied successfully"
}
```

**Status Codes**
- `200`: Smoothing applied successfully
- `404`: Session not found
- `500`: Error applying smoothing

---

### 4. Download Processed File

**GET** `/download/{session_id}`

Download the processed CGATS file.

**Parameters**
| Name | Type | Required | Description |
|------|------|----------|-------------|
| session_id | string | Yes | Session ID from upload response |

**Response**
- Content-Type: `text/plain`
- Body: CGATS file content
- Filename: `{original_name}_smoothed.txt`

**Status Codes**
- `200`: File downloaded successfully
- `404`: Session or file not found

---

## CORS Configuration

The API allows requests from:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

All HTTP methods and headers are allowed for these origins.

---

## Error Handling

All errors return a JSON response with the following structure:

```json
{
  "detail": "Error message description"
}
```

Common HTTP status codes:
- `400`: Bad Request - Invalid input
- `404`: Not Found - Resource not found
- `500`: Internal Server Error - Server-side error

---

## Rate Limiting

Currently, no rate limiting is implemented. For production use, consider implementing rate limiting to prevent abuse.

---

## Session Management

Sessions are stored in memory and will be lost on server restart. For production use, consider implementing persistent session storage.

**Session Data Structure**
```python
{
  "session_id": {
    "original_data": [...],
    "smoothed_data": [...],
    "filename": "sample.txt",
    "file_path": "/path/to/uploaded/file",
    "output_path": "/path/to/processed/file",
    "output_filename": "sample_smoothed.txt",
    "smoothness": 1.0
  }
}
```

---

## CGATS File Format

### Supported Fields
- `SAMPLE_ID`: Sample identifier
- `CMYK_C`: Cyan value (0-100)
- `CMYK_M`: Magenta value (0-100)
- `CMYK_Y`: Yellow value (0-100)
- `CMYK_K`: Black value (0-100)

### Example CGATS File
```
CGATS.17
INSTRUMENTATION "X-Rite i1iO"
ORIGINATOR "Onyx Graphics"

BEGIN_DATA_FORMAT
SAMPLE_ID CMYK_C CMYK_M CMYK_Y CMYK_K
END_DATA_FORMAT

NUMBER_OF_FIELDS 5
NUMBER_OF_SETS 11

BEGIN_DATA
1 0.00 0.00 0.00 0.00
2 10.00 0.00 0.00 0.00
3 20.00 0.00 0.00 0.00
...
END_DATA
```

---

## Examples

### cURL Example

**Upload File**
```bash
curl -X POST http://localhost:8000/upload \
  -F "file=@sample.txt"
```

**Apply Smoothing**
```bash
curl -X POST http://localhost:8000/smooth \
  -H "Content-Type: application/json" \
  -d '{"session_id": "550e8400-e29b-41d4-a716-446655440000", "smoothness": 1.0}'
```

**Download File**
```bash
curl -X GET http://localhost:8000/download/550e8400-e29b-41d4-a716-446655440000 \
  -o smoothed_output.txt
```

### Python Example

```python
import requests

# Upload file
with open('sample.txt', 'rb') as f:
    response = requests.post('http://localhost:8000/upload', files={'file': f})
    session_id = response.json()['session_id']

# Apply smoothing
response = requests.post('http://localhost:8000/smooth', json={
    'session_id': session_id,
    'smoothness': 1.0
})

# Download processed file
response = requests.get(f'http://localhost:8000/download/{session_id}')
with open('output.txt', 'wb') as f:
    f.write(response.content)
```

### JavaScript Example

```javascript
// Upload file
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const uploadResponse = await fetch('http://localhost:8000/upload', {
  method: 'POST',
  body: formData
});

const { session_id } = await uploadResponse.json();

// Apply smoothing
const smoothResponse = await fetch('http://localhost:8000/smooth', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ session_id, smoothness: 1.0 })
});

// Download file
window.location.href = `http://localhost:8000/download/${session_id}`;
```
