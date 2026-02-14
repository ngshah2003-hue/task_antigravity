import { toast } from 'react-toastify';

export const fileValidation = (file: File): boolean => {
  const MAX_FILE_SIZE = 5120; // in KB
  const fileSizeKiloBytes = file.size / 1024;

  if (fileSizeKiloBytes > MAX_FILE_SIZE) {
    toast.error('File size is greater than maximum limit');
    return false;
  }

  if (!file.name.match(/\.(jpg|jpeg|png)$/i)) {
    toast.error('Please select a valid image (jpg, jpeg, png).');
    return false;
  }

  return true;
};

export const fileValidationSVG = (file: File): boolean => {
  const MAX_FILE_SIZE = 5120; // in KB
  const fileSizeKiloBytes = file.size / 1024;

  if (fileSizeKiloBytes > MAX_FILE_SIZE) {
    toast.error('File size is greater than maximum limit');
    return false;
  }

  if (!file.name.match(/\.svg$/i)) {
    toast.error('Please upload a valid SVG image.');
    return false;
  }

  return true;
};
