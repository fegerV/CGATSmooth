import pytest
import tempfile
import os
from parser import parse_cgats


def test_parse_valid_cgats_file():
    cgats_content = """CGATS.17
INSTRUMENTATION "X-Rite i1iO"
ORIGINATOR "Onyx Graphics"

BEGIN_DATA_FORMAT
SAMPLE_ID CMYK_C CMYK_M CMYK_Y CMYK_K
END_DATA_FORMAT

NUMBER_OF_FIELDS 5
NUMBER_OF_SETS 3

BEGIN_DATA
1 0.00 0.00 0.00 0.00
2 10.00 5.00 15.00 2.00
3 20.00 10.00 25.00 5.00
END_DATA
"""
    
    with tempfile.NamedTemporaryFile(mode='w', suffix='.txt', delete=False) as f:
        f.write(cgats_content)
        temp_file = f.name
    
    try:
        result = parse_cgats(temp_file)
        
        assert len(result) == 3
        assert result[0]['SAMPLE_ID'] == '1'
        assert result[0]['CMYK_C'] == '0.00'
        assert result[1]['CMYK_M'] == '5.00'
        assert result[2]['CMYK_K'] == '5.00'
    finally:
        os.unlink(temp_file)


def test_parse_cgats_with_header():
    cgats_content = """CGATS.17
INSTRUMENTATION "Test Device"

BEGIN_DATA_FORMAT
SAMPLE_ID CMYK_C CMYK_M CMYK_Y CMYK_K
END_DATA_FORMAT

NUMBER_OF_FIELDS 5
NUMBER_OF_SETS 2

BEGIN_DATA
A 1.50 2.50 3.50 4.50
B 5.50 6.50 7.50 8.50
END_DATA
"""
    
    with tempfile.NamedTemporaryFile(mode='w', suffix='.cgats', delete=False) as f:
        f.write(cgats_content)
        temp_file = f.name
    
    try:
        result = parse_cgats(temp_file)
        
        assert len(result) == 2
        assert result[0]['SAMPLE_ID'] == 'A'
        assert result[1]['CMYK_Y'] == '7.50'
    finally:
        os.unlink(temp_file)


def test_parse_empty_file():
    with tempfile.NamedTemporaryFile(mode='w', suffix='.txt', delete=False) as f:
        f.write("")
        temp_file = f.name
    
    try:
        with pytest.raises(Exception):
            parse_cgats(temp_file)
    finally:
        os.unlink(temp_file)


def test_parse_invalid_format():
    content = """This is not a CGATS file
Just random text"""
    
    with tempfile.NamedTemporaryFile(mode='w', suffix='.txt', delete=False) as f:
        f.write(content)
        temp_file = f.name
    
    try:
        with pytest.raises(Exception):
            parse_cgats(temp_file)
    finally:
        os.unlink(temp_file)


def test_parse_missing_data_section():
    cgats_content = """CGATS.17
BEGIN_DATA_FORMAT
SAMPLE_ID CMYK_C CMYK_M CMYK_Y CMYK_K
END_DATA_FORMAT
"""
    
    with tempfile.NamedTemporaryFile(mode='w', suffix='.txt', delete=False) as f:
        f.write(cgats_content)
        temp_file = f.name
    
    try:
        with pytest.raises(Exception):
            parse_cgats(temp_file)
    finally:
        os.unlink(temp_file)


if __name__ == '__main__':
    pytest.main([__file__, '-v'])
