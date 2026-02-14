type ValidationResult = {
  isValid: boolean;
  message: string;
};

type GenericObject = Record<string, boolean>;

const Validations = {
  checkNetConnection: async (): Promise<boolean> => window.navigator.onLine,

  isNameValid: (name: string): ValidationResult => {
    const trimmedTitle = name?.trim();
    const isValidLength = trimmedTitle.length >= 3 && trimmedTitle.length <= 50;

    if (!isValidLength) {
      return {
        isValid: false,
        message: 'Length must be between 3 to 50 characters.',
      };
    }

    const pattern = /^[a-zA-Z0-9\s]+$/;
    const isCharValid = pattern.test(trimmedTitle);

    if (!isCharValid) {
      return {
        isValid: false,
        message: 'Only alphanumeric characters and spaces are allowed.',
      };
    }

    return {
      isValid: true,
      message: '',
    };
  },

  validateObject: async (obj: GenericObject): Promise<boolean> => {
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        if (obj[key] !== false) {
          return false;
        }
      }
    }
    return true;
  },

  validatePrice: async (value: string): Promise<boolean> => {
    const pattern = /^\d{0,5}(\.\d{0,2})?$/;
    return pattern.test(value.trim());
  },

  allowOnlyNumbers: async (value: string): Promise<boolean> => {
    const pattern = /^[0-9]+$/;
    return pattern.test(value.trim());
  },

  checkImageSize: async (file: File, width: number, height: number): Promise<boolean> =>
    new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        resolve(img.width === width && img.height === height);
      };
      img.onerror = () => {
        resolve(false);
      };
      img.src = URL.createObjectURL(file);
    }),
};

export default Validations;
