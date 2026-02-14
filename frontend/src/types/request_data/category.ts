export type CategoryRecord = {
  _id: string;
  name: string;
  active: boolean;
  image: string;
};
export type QuestionRecord = {
  _id: string;
  questionName: string;
  category: { reference: string; name: string };
  choices: string[];
  multiSelect: boolean;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CategoryFetchParams = {
  pageNo: number;
  limit: number;
  sortKey: string;
  sortOrder: number;
  needCount: boolean;
  searchTerm: string;
};

export type ProductCategory = {
  _id: string;
  name: string;
  _createdAt: string;
  active? : boolean;
};
