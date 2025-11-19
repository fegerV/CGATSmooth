import pytest
from smoothing import smooth_curves


def test_smooth_curves_basic():
    original_data = [
        {'SAMPLE_ID': '1', 'CMYK_C': '0.00', 'CMYK_M': '0.00', 'CMYK_Y': '0.00', 'CMYK_K': '0.00'},
        {'SAMPLE_ID': '2', 'CMYK_C': '10.00', 'CMYK_M': '5.00', 'CMYK_Y': '15.00', 'CMYK_K': '2.00'},
        {'SAMPLE_ID': '3', 'CMYK_C': '20.00', 'CMYK_M': '10.00', 'CMYK_Y': '25.00', 'CMYK_K': '5.00'},
    ]
    
    smoothed = smooth_curves(original_data, smoothness=1.0)
    
    assert len(smoothed) == len(original_data)
    assert all('SAMPLE_ID' in row for row in smoothed)
    assert all('CMYK_C' in row for row in smoothed)


def test_smooth_curves_preserves_structure():
    original_data = [
        {'SAMPLE_ID': 'A', 'CMYK_C': '5.50', 'CMYK_M': '6.50', 'CMYK_Y': '7.50', 'CMYK_K': '8.50'},
        {'SAMPLE_ID': 'B', 'CMYK_C': '15.50', 'CMYK_M': '16.50', 'CMYK_Y': '17.50', 'CMYK_K': '18.50'},
    ]
    
    smoothed = smooth_curves(original_data, smoothness=2.0)
    
    assert smoothed[0]['SAMPLE_ID'] == 'A'
    assert smoothed[1]['SAMPLE_ID'] == 'B'


def test_smooth_curves_different_smoothness_levels():
    original_data = [
        {'SAMPLE_ID': str(i), 'CMYK_C': str(float(i * 10)), 'CMYK_M': '0.00', 'CMYK_Y': '0.00', 'CMYK_K': '0.00'}
        for i in range(11)
    ]
    
    smoothed_low = smooth_curves(original_data, smoothness=0.1)
    smoothed_medium = smooth_curves(original_data, smoothness=1.0)
    smoothed_high = smooth_curves(original_data, smoothness=5.0)
    
    assert len(smoothed_low) == len(original_data)
    assert len(smoothed_medium) == len(original_data)
    assert len(smoothed_high) == len(original_data)


def test_smooth_curves_with_noise():
    original_data = [
        {'SAMPLE_ID': '1', 'CMYK_C': '0.00', 'CMYK_M': '0.00', 'CMYK_Y': '0.00', 'CMYK_K': '0.00'},
        {'SAMPLE_ID': '2', 'CMYK_C': '10.00', 'CMYK_M': '9.50', 'CMYK_Y': '10.50', 'CMYK_K': '10.00'},
        {'SAMPLE_ID': '3', 'CMYK_C': '8.00', 'CMYK_M': '10.50', 'CMYK_Y': '9.00', 'CMYK_K': '9.50'},
        {'SAMPLE_ID': '4', 'CMYK_C': '20.00', 'CMYK_M': '19.50', 'CMYK_Y': '20.50', 'CMYK_K': '20.00'},
    ]
    
    smoothed = smooth_curves(original_data, smoothness=2.0)
    
    c_values = [float(row['CMYK_C']) for row in smoothed]
    
    for i in range(1, len(c_values)):
        assert c_values[i] >= c_values[i-1] - 5.0


def test_smooth_curves_empty_data():
    with pytest.raises(Exception):
        smooth_curves([], smoothness=1.0)


def test_smooth_curves_single_point():
    original_data = [
        {'SAMPLE_ID': '1', 'CMYK_C': '50.00', 'CMYK_M': '50.00', 'CMYK_Y': '50.00', 'CMYK_K': '50.00'},
    ]
    
    smoothed = smooth_curves(original_data, smoothness=1.0)
    
    assert len(smoothed) == 1
    assert smoothed[0]['CMYK_C'] == '50.00'


if __name__ == '__main__':
    pytest.main([__file__, '-v'])
