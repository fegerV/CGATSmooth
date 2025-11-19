import re
from typing import Dict, List, Any

def parse_cgats(file_path: str) -> Dict[str, Any]:
    """Parse CGATS file and extract data"""
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    lines = [line.strip() for line in content.split('\n') if line.strip()]
    
    result = {
        'metadata': {},
        'fields': [],
        'data': []
    }
    
    # Parse metadata
    for i, line in enumerate(lines):
        if line.startswith('CGATS'):
            result['metadata']['cgats_version'] = line.split()[1]
        elif line.startswith('ORIGINATOR'):
            result['metadata']['originator'] = line.split('"')[1]
        elif line.startswith('FILE_DESCRIPTOR'):
            result['metadata']['file_descriptor'] = line.split('"')[1]
        elif line.startswith('CREATED'):
            result['metadata']['created'] = line.split('"')[1]
        elif line.startswith('NUMBER_OF_FIELDS'):
            result['metadata']['number_of_fields'] = int(line.split()[1])
    
    # Find data format section
    data_format_start = None
    data_start = None
    found_end_data_format = False
    
    for i, line in enumerate(lines):
        if line == 'BEGIN_DATA_FORMAT':
            data_format_start = i + 1
        elif line == 'END_DATA_FORMAT':
            found_end_data_format = True
        elif line == 'BEGIN_DATA' and found_end_data_format:
            data_start = i + 1
            break
    
    # Extract field names
    if data_format_start is not None and data_format_start < len(lines):
        fields_line = lines[data_format_start]
        result['fields'] = fields_line.split()
    
    # Extract data rows
    if data_start:
        for i in range(data_start, len(lines)):
            if lines[i] == 'END_DATA':
                break
            
            # Split line and handle quoted values
            parts = re.split(r'\s+', lines[i].strip())
            
            if len(parts) >= len(result['fields']):
                row = {}
                for j, field in enumerate(result['fields']):
                    if j < len(parts):
                        try:
                            # Try to convert to float for numeric fields
                            value = float(parts[j])
                            row[field] = value
                        except ValueError:
                            # Keep as string if not numeric
                            row[field] = parts[j]
                
                result['data'].append(row)
    
    return result

def extract_curve_data(cgats_data: Dict[str, Any]) -> Dict[str, List[float]]:
    """Extract curve data for visualization"""
    
    fields = cgats_data['fields']
    data = cgats_data['data']
    
    curves = {}
    
    # Find CMYK fields
    cmyk_fields = [f for f in fields if f.startswith('CMYK_')]
    
    for field in cmyk_fields:
        curves[field] = [row.get(field, 0) for row in data]
    
    # Add SAMPLE_ID as x-axis if available
    if 'SAMPLE_ID' in fields:
        curves['x'] = [row.get('SAMPLE_ID', i) for i, row in enumerate(data)]
    else:
        curves['x'] = list(range(len(data)))
    
    return curves