export const CMSAPIJSON = {
  EditCms: (data: { cmsType: number; content: string }) => {
    return {
      cmsType: data.cmsType,
      content: data.content,
    };
  },
};
