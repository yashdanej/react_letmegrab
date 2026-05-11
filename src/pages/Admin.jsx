import React, { useEffect, useState } from "react";
import { setPage } from "../redux/slices/navSlice";
import { addQuestion, deleteQuestion } from "../redux/slices/quizSlice";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { validationQuizForm } from "../Utils";
import { toast } from "react-toastify";

const Admin = () => {
  const dispatch = useDispatch();
  const { questions } = useSelector((state) => state.quiz);
  const results = localStorage.getItem('quizResults') ? JSON.parse(localStorage.getItem('quizResults')) : [];
  console.log("results", results);
  
  useEffect(() => {
    dispatch(setPage("admin"));
  }, []);
  const [adminPage, setAdminPage] = useState("que");

  const formik = useFormik({
    initialValues: {
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      correct: 0,
    },
    validationSchema: validationQuizForm,
    onSubmit: (values, { resetForm }) => {
      console.log("values", values);
      const newQuestion = {
        id: Date.now(),
        question: values.question,
        options: [
          values.option1,
          values.option2,
          values.option3,
          values.option4,
        ],
        correct: Number(values.correct),
      };
      dispatch(addQuestion(newQuestion));
      toast.success("Question added");
      resetForm();
    },
  });

  const handleDelete = (id) => {
    try {
      dispatch(deleteQuestion(id));
      toast.success("Question removed");
    } catch (error) {
      toast.error("Error while removing question", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pt-30 px-6 pb-20">
      <div className="flex gap-5">
        <div
          onClick={() => setAdminPage("que")}
          style={adminPage == "que" ? { color: "white" } : { color: "black" }}
          className={`${adminPage === "que" ? "bg-amber-400" : "border border-amber-500"}  text-white cursor-pointer p-2 rounded-sm`}
        >
          Questions
        </div>
        <div
          onClick={() => setAdminPage("results")}
          style={
            adminPage == "results" ? { color: "white" } : { color: "black" }
          }
          className={`${adminPage === "results" ? "bg-amber-400" : "border border-amber-500"}  text-white cursor-pointer p-2 rounded-sm`}
        >
          Results
        </div>
      </div>
      {adminPage === "que" ? (
        <>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <p className="text-amber-500 uppercase tracking-[5px] text-sm font-bold font-new">
                Admin Panel
              </p>
              <h1 className="text-5xl font-black mt-3">
                Manage Quiz Questions
              </h1>
            </div>
            <div className="bg-white border border-black/5 shadow-md rounded-2xl px-6 py-4">
              <p className="text-black/50 text-sm">Total Questions</p>
              <h2 className="text-3xl font-black">{questions.length}</h2>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            <form
              onSubmit={formik.handleSubmit}
              className="w-full lg:w-[400px] bg-white rounded-3xl shadow-xl border border-black/5 p-7 h-fit lg:sticky lg:top-30"
            >
              <h2 className="text-3xl font-black mb-8">Add Question</h2>
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-semibold text-black/60">
                    Question
                  </label>
                  <textarea
                    name="question"
                    value={formik.values.question}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter question"
                    className="w-full mt-2 border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500 resize-none h-[120px]"
                  />
                  {formik.touched.question && formik.errors.question && (
                    <p className="text-red-500 text-sm mt-2">
                      {formik.errors.question}
                    </p>
                  )}
                </div>

                {["option1", "option2", "option3", "option4"].map(
                  (item, index) => (
                    <div key={item}>
                      <input
                        type="text"
                        name={item}
                        placeholder={`Option ${index + 1}`}
                        value={formik.values[item]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className="w-full border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                      />

                      {formik.touched[item] && formik.errors[item] && (
                        <p className="text-red-500 text-sm mt-2">
                          {formik.errors[item]}
                        </p>
                      )}
                    </div>
                  ),
                )}

                <div>
                  <label className="text-sm font-semibold text-black/60">
                    Correct Option
                  </label>
                  <select
                    name="correct"
                    value={formik.values.correct}
                    onChange={formik.handleChange}
                    className="w-full mt-2 border border-black/10 rounded-2xl px-5 py-4 outline-none focus:border-amber-500 bg-white"
                  >
                    <option value={0}>Option 1</option>
                    <option value={1}>Option 2</option>
                    <option value={2}>Option 3</option>
                    <option value={3}>Option 4</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 transition-all duration-300 text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
                >
                  Add Question
                </button>
              </div>
            </form>

            <div className="flex-1 space-y-6">
              {questions.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl shadow-lg border border-black/5 p-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-500 font-black text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-black/40 text-sm uppercase tracking-[3px] font-new">
                        Quiz Question
                      </p>
                      <h2 className="text-2xl font-black mt-1">
                        {item.question}
                      </h2>
                    </div>
                    <div
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-400 text-white cursor-pointer p-2 rounded-sm"
                    >
                      Delete
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mt-8">
                    {item.options.map((option, i) => (
                      <div
                        key={i}
                        className={`
                                p-5 rounded-2xl border text-lg font-semibold
                                ${
                                  item.correct === i
                                    ? "bg-amber-50 border-amber-500 text-amber-600"
                                    : "border-black/10"
                                }
                                `}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="space-y-6 mt-10">
            {results && results.length > 0 ? (
              results
                .slice()
                .reverse()
                .map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl shadow-lg border border-black/5 p-7"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                      {/* LEFT */}
                      <div className="flex items-start gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-500 font-black text-xl">
                          {index + 1}
                        </div>

                        <div>
                          <p className="text-black/40 uppercase tracking-[3px] text-xs font-new">
                            Quiz Attempt
                          </p>

                          <h2 className="text-3xl font-black mt-1">
                            {item.userName}
                          </h2>

                          <p className="text-black/50 mt-2">{item.email}</p>

                          <p className="text-black/40 text-sm mt-3">
                            Submitted At : {item.submittedAt}
                          </p>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="flex flex-wrap gap-4">
                        <div className="bg-[#faf7f2] rounded-2xl px-6 py-4 min-w-[140px]">
                          <p className="text-black/40 text-sm">Score</p>

                          <h3 className="text-3xl font-black">
                            {item.score}/{item.totalQuestions}
                          </h3>
                        </div>

                        <div
                          className={`
                    rounded-2xl px-6 py-4 min-w-[220px]

                    ${
                      item.score >= 8
                        ? "bg-green-100 text-green-700"
                        : item.score >= 5
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                    }
                  `}
                        >
                          <p className="text-sm opacity-70">Performance</p>

                          <h3 className="text-2xl font-black mt-1">
                            {item.result}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <div className="bg-white rounded-3xl shadow-lg border border-black/5 p-20 text-center">
                <h2 className="text-4xl font-black">No Quiz Results Yet</h2>

                <p className="text-black/50 mt-4">
                  Users quiz attempts will appear here
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Admin;
