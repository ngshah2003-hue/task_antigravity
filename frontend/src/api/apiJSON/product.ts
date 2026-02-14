interface ImageData {
  file: File | null;
  reference?: string; 
  url?: string; 
}

export const productJSON = {
  addProduct: (productData: {
    categoryReference: string;
    name: string;
    description: string;
    url?: string;
    maternityKit: boolean;
    price: number;
    images: Array<{ file: File | null }>;
  }) => {
    const form = new FormData();

    form.append('categoryReference', productData.categoryReference);
    form.append('name', productData.name);
    form.append('description', productData.description || '');
    if (productData.url) {
      form.append('url', productData.url);
    }
    form.append('maternityKit', productData.maternityKit ? 'true' : 'false');
    form.append('price', productData.price.toString());

    if (productData.images && productData.images.length > 0) {
      productData.images.forEach((image, index) => {
        if (image.file) {
          form.append(`attachments[${index}][index]`, String(index));
          form.append(`attachments[${index}][file]`, image.file);
        }
      });
    }

    return form;
  },

  updateProduct: (productData: {
    categoryReference: string;
    name: string;
    description: string;
    url?: string;
    maternityKit: boolean;
    price: number;
    images: ImageData[]; 
  }) => {
    const form = new FormData();

    form.append('categoryReference', productData.categoryReference);
    form.append('name', productData.name);
    form.append('description', productData.description || '');
    if (productData.url) {
      form.append('url', productData.url);
    }
    form.append('maternityKit', productData.maternityKit ? 'true' : 'false');
    form.append('price', productData.price.toString());

    if (productData.images && productData.images.length > 0) {
      productData.images.forEach((image, index) => {
        form.append(`attachments[${index}][index]`, String(index));

        if (image.reference) {
          form.append(`attachments[${index}][reference]`, image.reference);
        }

        if (image.file) {
          form.append(`attachments[${index}][file]`, image.file);
        }
      });
    }

    return form;
  },
};
