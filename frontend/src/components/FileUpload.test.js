import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FileUpload from './FileUpload';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key,
  }),
}));

describe('FileUpload Component', () => {
  test('renders upload section with title', () => {
    render(<FileUpload onFileUpload={jest.fn()} loading={false} />);
    expect(screen.getByText('uploadSection.title')).toBeInTheDocument();
  });

  test('renders description text', () => {
    render(<FileUpload onFileUpload={jest.fn()} loading={false} />);
    expect(screen.getByText('uploadSection.description')).toBeInTheDocument();
  });

  test('renders select file button', () => {
    render(<FileUpload onFileUpload={jest.fn()} loading={false} />);
    expect(screen.getByText('uploadSection.selectFile')).toBeInTheDocument();
  });

  test('shows loading state when uploading', () => {
    render(<FileUpload onFileUpload={jest.fn()} loading={true} />);
    expect(screen.getByText('uploadSection.uploading')).toBeInTheDocument();
  });

  test('calls onFileUpload when file is selected', () => {
    const mockOnFileUpload = jest.fn();
    render(<FileUpload onFileUpload={mockOnFileUpload} loading={false} />);

    const file = new File(['sample cgats content'], 'sample.txt', {
      type: 'text/plain',
    });
    const input = document.querySelector('input[type="file"]');

    fireEvent.change(input, { target: { files: [file] } });

    expect(mockOnFileUpload).toHaveBeenCalledWith(file);
  });

  test('button is disabled when loading', () => {
    render(<FileUpload onFileUpload={jest.fn()} loading={true} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });
});
