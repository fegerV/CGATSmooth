def write_cgats(cgats_data: dict, file_path: str):
    """Write CGATS data to file"""
    
    metadata = cgats_data['metadata']
    fields = cgats_data['fields']
    data = cgats_data['data']
    
    with open(file_path, 'w', encoding='utf-8') as f:
        # Write metadata
        if 'cgats_version' in metadata:
            f.write(f"CGATS {metadata['cgats_version']}\n")
        
        if 'originator' in metadata:
            f.write(f'ORIGINATOR "{metadata["originator"]}"\n')
        else:
            f.write('ORIGINATOR "CGATS Curve Smoother"\n')
        
        if 'file_descriptor' in metadata:
            f.write(f'FILE_DESCRIPTOR "{metadata["file_descriptor"]}"\n')
        else:
            f.write('FILE_DESCRIPTOR "Smoothed Curve Data"\n')
        
        if 'created' in metadata:
            f.write(f'CREATED "{metadata["created"]}"\n')
        
        f.write(f"NUMBER_OF_FIELDS {len(fields)}\n")
        
        # Write data format
        f.write("BEGIN_DATA_FORMAT\n")
        f.write(" ".join(fields) + "\n")
        f.write("END_DATA_FORMAT\n")
        
        # Write data
        f.write("BEGIN_DATA\n")
        for row in data:
            values = []
            for field in fields:
                value = row.get(field, 0)
                if isinstance(value, (int, float)):
                    # Format with appropriate precision
                    if field.startswith('CMYK_'):
                        values.append(f"{value:.3f}")
                    else:
                        values.append(str(int(value)) if isinstance(value, (int, float)) and value == int(value) else str(value))
                else:
                    values.append(str(value))
            
            f.write(" ".join(values) + "\n")
        f.write("END_DATA\n")