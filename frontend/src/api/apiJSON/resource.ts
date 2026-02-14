export const resourceJSON = {
  addResource: (resourceData: {
    title: string;
    summary: string;
    category: string;
    mimeType: number; // 1=Image, 2=Video, 3=PDF, 4=Audio
    files: File[];
  }) => {
    const form = new FormData();
    form.append('title', resourceData.title);
    form.append('summary', resourceData.summary);
    form.append('category', resourceData.category);
    form.append('mimeType', resourceData.mimeType.toString());

    resourceData.files.forEach(file => {
      form.append('files', file);
    });

    return form;
  },

  updateResource: (resourceData: {
    title: string;
    summary: string;
    category: string;
    mimeType: number;
    attachments: Array<{ reference?: string; index: number; file?: File | null }>;
    newFiles?: Array<{ file: File | null; isThumbnail?: boolean }>;
  }) => {
    const form = new FormData();
    form.append('title', resourceData.title);
    form.append('summary', resourceData.summary);
    form.append('category', resourceData.category);
    form.append('mimeType', resourceData.mimeType.toString());

    if (resourceData.attachments && resourceData.attachments.length > 0) {
      resourceData.attachments.forEach((attachment, index) => {
        form.append(`attachments[${index}][index]`, String(attachment.index));
        if (attachment.reference) {
          form.append(`attachments[${index}][reference]`, attachment.reference);
        }
        if (attachment.file) {
          form.append(`attachments[${index}][file]`, attachment.file);
        }
      });
    }

    if (resourceData.newFiles && resourceData.newFiles.length > 0) {
      resourceData.newFiles.forEach(fileObj => {
        if (fileObj.file) {
          form.append('files', fileObj.file);
        }
      });
    }

    return form;
  },
};
