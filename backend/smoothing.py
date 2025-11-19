from typing import Dict, List, Any

def simple_moving_average(data: List[float], window_size: int) -> List[float]:
    """Apply simple moving average smoothing"""
    if not data or window_size <= 1:
        return data.copy()
    
    smoothed = []
    half_window = window_size // 2
    
    for i in range(len(data)):
        start = max(0, i - half_window)
        end = min(len(data), i + half_window + 1)
        avg = sum(data[start:end]) / (end - start)
        smoothed.append(avg)
    
    return smoothed

def smooth_curves(cgats_data: Dict[str, Any], smoothness: float = 1.0) -> Dict[str, Any]:
    """Apply smoothing to curves in CGATS data"""
    
    # Create a copy of the original data
    smoothed_data = cgats_data.copy()
    smoothed_data['data'] = []
    
    fields = cgats_data['fields']
    original_data = cgats_data['data']
    
    # Find CMYK fields to smooth
    cmyk_fields = [f for f in fields if f.startswith('CMYK_')]
    
    # Prepare data for smoothing
    y_values = {field: [] for field in cmyk_fields}
    
    for row in original_data:
        for field in cmyk_fields:
            y_values[field].append(row.get(field, 0))
    
    # Apply smoothing to each curve
    smoothed_y_values = {}
    window_size = max(1, int(smoothness))
    
    for field in cmyk_fields:
        y = y_values[field]
        smoothed_y_values[field] = simple_moving_average(y, window_size)
    
    # Create smoothed data rows
    for i, original_row in enumerate(original_data):
        new_row = original_row.copy()
        
        # Update CMYK values with smoothed ones
        for field in cmyk_fields:
            if i < len(smoothed_y_values[field]):
                new_row[field] = smoothed_y_values[field][i]
        
        smoothed_data['data'].append(new_row)
    
    # Add smoothing info to metadata
    smoothed_data['metadata']['smoothness'] = smoothness
    smoothed_data['metadata']['smoothing_applied'] = True
    
    return smoothed_data

def calculate_differences(original_data: Dict[str, Any], smoothed_data: Dict[str, Any]) -> Dict[str, Any]:
    """Calculate differences between original and smoothed data"""
    
    differences = {
        'metadata': smoothed_data['metadata'],
        'fields': smoothed_data['fields'],
        'data': []
    }
    
    original_rows = original_data['data']
    smoothed_rows = smoothed_data['data']
    
    cmyk_fields = [f for f in smoothed_data['fields'] if f.startswith('CMYK_')]
    
    for i, (orig_row, smooth_row) in enumerate(zip(original_rows, smoothed_rows)):
        diff_row = {}
        
        # Copy non-CMYK fields
        for field in smoothed_data['fields']:
            if field not in cmyk_fields:
                diff_row[field] = smooth_row.get(field)
            else:
                original_value = orig_row.get(field, 0)
                smoothed_value = smooth_row.get(field, 0)
                difference = smoothed_value - original_value
                
                diff_row[field] = {
                    'original': original_value,
                    'smoothed': smoothed_value,
                    'difference': difference
                }
        
        differences['data'].append(diff_row)
    
    return differences