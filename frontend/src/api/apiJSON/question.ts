interface AnswerData {
  _id?: string; 
  name: string;
}

export const questionJSON = {
  addQuestion: (questionData: {
    categoryReference: string;
    question: string;
    questionType: number;
    isMultiSelect: boolean;
    questionRequired?: boolean;
    answers: Array<{ name: string }>;
  }) => {
    const body: any = {
      categoryReference: questionData.categoryReference,
      question: questionData.question,
      questionType: questionData.questionType,
      isMultiSelect: questionData.isMultiSelect,
      questionRequired:
        questionData.questionRequired !== undefined ? questionData.questionRequired : false,
      answers: questionData.answers,
    };

    return body;
  },

  updateQuestion: (questionData: {
    categoryReference: string;
    question: string;
    questionType: number;
    isMultiSelect: boolean;
    questionRequired?: boolean;
    answers: AnswerData[];
  }) => {
    const body: any = {
      categoryReference: questionData.categoryReference,
      question: questionData.question,
      questionType: questionData.questionType,
      isMultiSelect: questionData.isMultiSelect,
      questionRequired:
        questionData.questionRequired !== undefined ? questionData.questionRequired : false,
      answers: questionData.answers,
    };

    return body;
  },
};
