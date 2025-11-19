# Testing Guide

## Overview

CGATS Curve Smoother includes comprehensive automated tests for both backend and frontend components. This guide explains how to run tests, write new tests, and understand the testing strategy.

## Test Structure

```
cgats-smoother/
├── backend/
│   └── tests/
│       ├── __init__.py
│       ├── test_parser.py      # CGATS file parsing tests
│       ├── test_smoothing.py   # Smoothing algorithm tests
│       └── test_main.py        # API endpoint integration tests
├── frontend/src/
│   └── components/
│       └── FileUpload.test.js  # Component behavior tests
├── pytest.ini                  # Pytest configuration
└── run-tests.sh                # Unified test runner
```

## Running Tests

### All Tests (Recommended)

```bash
./run-tests.sh
```

This script runs both backend and frontend tests in sequence.

### Backend Tests Only

```bash
# From project root
pytest backend/tests -v

# Run specific test file
pytest backend/tests/test_parser.py -v

# Run specific test function
pytest backend/tests/test_parser.py::test_parse_valid_cgats_file -v
```

### Frontend Tests Only

```bash
cd frontend
npm test

# Run in CI mode (non-interactive)
CI=true npm test

# Run with coverage
npm test -- --coverage
```

## Backend Tests

### test_parser.py

Tests the CGATS file parsing functionality.

**Test Cases:**
- `test_parse_valid_cgats_file`: Validates correct parsing of well-formed CGATS files
- `test_parse_cgats_with_header`: Tests parsing with metadata headers
- `test_parse_empty_file`: Ensures empty files raise exceptions
- `test_parse_invalid_format`: Validates rejection of non-CGATS files
- `test_parse_missing_data_section`: Tests error handling for incomplete files

**Coverage:**
- Valid CGATS format parsing
- Field extraction (SAMPLE_ID, CMYK_C, CMYK_M, CMYK_Y, CMYK_K)
- Error handling for malformed files
- Edge cases (empty files, missing sections)

### test_smoothing.py

Tests the curve smoothing algorithms.

**Test Cases:**
- `test_smooth_curves_basic`: Validates basic smoothing functionality
- `test_smooth_curves_preserves_structure`: Ensures data structure integrity
- `test_smooth_curves_different_smoothness_levels`: Tests various smoothness parameters
- `test_smooth_curves_with_noise`: Validates noise reduction
- `test_smooth_curves_empty_data`: Tests error handling for empty input
- `test_smooth_curves_single_point`: Edge case with single data point

**Coverage:**
- Smoothness parameter variations (0.1 - 10.0)
- Data structure preservation
- Algorithm correctness
- Edge cases (empty data, single point)

### test_main.py

Integration tests for FastAPI endpoints.

**Test Cases:**
- `test_health_check`: Validates health endpoint
- `test_upload_cgats_file_returns_session_and_data`: Tests file upload
- `test_upload_rejects_invalid_extension`: Validates file type checking
- `test_smooth_endpoint_returns_smoothed_data`: Tests smoothing endpoint
- `test_smooth_endpoint_requires_existing_session`: Tests session validation
- `test_download_endpoint_returns_file`: Tests file download
- `test_download_requires_processed_file`: Tests download prerequisites

**Coverage:**
- Complete request/response cycle
- Session management
- File upload/processing/download pipeline
- Error handling and validation
- HTTP status codes

**Fixtures:**
- `client`: FastAPI TestClient instance
- `cleanup`: Automatic cleanup of files and sessions after each test

## Frontend Tests

### FileUpload.test.js

Tests the FileUpload component behavior.

**Test Cases:**
- `renders upload section with title`: Component rendering
- `renders description text`: Text content validation
- `renders select file button`: Button presence
- `shows loading state when uploading`: Loading state handling
- `calls onFileUpload when file is selected`: Event handler verification
- `button is disabled when loading`: Disabled state validation

**Coverage:**
- Component rendering
- Translation integration
- User interactions (file selection)
- Loading states
- Event callbacks

**Mocking:**
- `react-i18next`: Translation hook mocked to return translation keys

## Test Dependencies

### Backend
```
pytest==7.4.0        # Testing framework
httpx==0.24.1        # HTTP client for TestClient
```

### Frontend
```
@testing-library/react       # React testing utilities
@testing-library/jest-dom    # Custom matchers
@testing-library/user-event  # User interaction simulation
```

## Writing New Tests

### Backend Test Template

```python
import pytest
from your_module import your_function

def test_your_feature():
    # Arrange
    input_data = {...}
    
    # Act
    result = your_function(input_data)
    
    # Assert
    assert result == expected_value
    assert len(result) > 0
    
def test_your_feature_error_case():
    with pytest.raises(Exception):
        your_function(invalid_input)
```

### Frontend Test Template

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import YourComponent from './YourComponent';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe('YourComponent', () => {
  test('renders correctly', () => {
    render(<YourComponent />);
    expect(screen.getByText('some.translation.key')).toBeInTheDocument();
  });

  test('handles user interaction', () => {
    const mockHandler = jest.fn();
    render(<YourComponent onAction={mockHandler} />);
    
    fireEvent.click(screen.getByRole('button'));
    
    expect(mockHandler).toHaveBeenCalled();
  });
});
```

## Testing Best Practices

### General
1. **Write tests first** (TDD) or alongside features
2. **Keep tests isolated** - no dependencies between tests
3. **Use descriptive test names** - explain what is being tested
4. **Test behavior, not implementation** - focus on outputs, not internals
5. **Cover edge cases** - empty inputs, boundary values, errors

### Backend
1. **Use fixtures** for common setup (temp files, test data)
2. **Clean up resources** after tests (files, database entries)
3. **Mock external dependencies** (file system, network calls)
4. **Test both success and failure paths**
5. **Validate HTTP status codes and response structure**

### Frontend
1. **Mock external dependencies** (i18n, API calls, routing)
2. **Test user interactions** (clicks, inputs, form submissions)
3. **Verify accessibility** (roles, labels, keyboard navigation)
4. **Check loading/error states**
5. **Use screen queries** (getByRole, getByText, getByLabelText)

## Continuous Integration

Tests run automatically on:
- Pull requests
- Commits to main branch
- Pre-push git hooks (if configured)

### CI Configuration Example

```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Set up Python
        uses: actions/setup-python@v2
        with:
          python-version: 3.9
      - name: Install backend dependencies
        run: pip install -r backend/requirements.txt
      - name: Run backend tests
        run: pytest backend/tests -v
      - name: Set up Node
        uses: actions/setup-node@v2
        with:
          node-version: 16
      - name: Install frontend dependencies
        run: cd frontend && npm install
      - name: Run frontend tests
        run: cd frontend && CI=true npm test
```

## Test Coverage

### Current Coverage

- **Backend**: ~80% (parser, smoothing, API endpoints)
- **Frontend**: ~30% (FileUpload component)

### Coverage Goals

- Backend: 90%+ (all modules, edge cases)
- Frontend: 80%+ (all components, critical paths)

### Generating Coverage Reports

**Backend:**
```bash
pytest backend/tests --cov=backend --cov-report=html
open htmlcov/index.html
```

**Frontend:**
```bash
cd frontend
npm test -- --coverage --watchAll=false
open coverage/lcov-report/index.html
```

## Debugging Tests

### Backend

```bash
# Run with verbose output
pytest backend/tests -vv

# Run with print statements visible
pytest backend/tests -s

# Stop at first failure
pytest backend/tests -x

# Run specific test with debugger
pytest backend/tests/test_parser.py::test_parse_valid_cgats_file --pdb
```

### Frontend

```bash
# Run in watch mode
npm test

# Debug in Chrome DevTools
node --inspect-brk node_modules/.bin/jest --runInBand
```

## Common Issues

### Backend Tests Fail

**Problem**: Import errors
**Solution**: Ensure `__init__.py` files exist in backend/ and backend/tests/

**Problem**: File not found errors
**Solution**: Check paths are relative to project root, not test file

**Problem**: pytest not found
**Solution**: Install with `pip install pytest httpx`

### Frontend Tests Fail

**Problem**: Module not found
**Solution**: Run `npm install` in frontend directory

**Problem**: Tests hang
**Solution**: Use `CI=true npm test` for non-interactive mode

**Problem**: Translation mock errors
**Solution**: Ensure `react-i18next` is mocked in test files

## Future Testing Enhancements

- [ ] Add E2E tests with Playwright or Cypress
- [ ] Increase frontend test coverage to 80%+
- [ ] Add performance/load tests for backend
- [ ] Add visual regression tests for UI
- [ ] Set up automated test coverage reporting
- [ ] Add mutation testing
- [ ] Add accessibility (a11y) tests

---

**Last Updated**: November 2024
