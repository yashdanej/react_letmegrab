import { createSlice } from "@reduxjs/toolkit";
import { DEFAULT_QUE } from "../../Utils";

const loadingDefaultquestions = () => {
  const question = JSON.parse(localStorage.getItem("questions"));
  return question || DEFAULT_QUE;
};

const initialState = {
  questions: loadingDefaultquestions(),
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    addQuestion: (state, action) => {
      console.log("action", action.payload);
      state.questions.push(action.payload);
      localStorage.setItem("questions", JSON.stringify(state.questions));
    },
    deleteQuestion: (state, action) => {
      console.log("action", action);
      state.questions = state.questions.filter(
        (ele) => ele.id != action.payload,
      );
      localStorage.setItem("questions", JSON.stringify(state.questions));
    },
  },
});

export const { addQuestion, deleteQuestion } = quizSlice.actions;
export default quizSlice.reducer;
