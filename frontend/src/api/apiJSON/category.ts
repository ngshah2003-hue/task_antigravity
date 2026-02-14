export const categoryJSON = {
  addCategory: (categoryData: { name: string; imageReader: any }) => {
    const form = new FormData();
    form.append('name', categoryData.name);
    if (categoryData.imageReader) {
      form.append('image', categoryData.imageReader);
    }
    return form;
  },
  editCategory: (categoryData: { name: string; imageReader: any }) => {
    const form = new FormData();
    form.append('name', categoryData.name);
    if (categoryData.imageReader) {
      form.append('image', categoryData.imageReader);
    }
    return form;
  },
};
