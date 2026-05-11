import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { setPage } from "../redux/slices/navSlice";

const User = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { questions } = useSelector((state) => state.quiz);
  console.log("isAuthenticated, user", isAuthenticated, user);
  console.log("questions", questions);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300);
  const [score, setScore] = useState(0);

  useEffect(() => {
    dispatch(setPage("user"));
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  const randomQuestions = useMemo(() => {
    return [...questions].sort(() => Math.random() - 0.5).slice(0, 10);
  }, [questions]);
  console.log("randomQuestions", randomQuestions);
  const currentQuestion = randomQuestions[currentIndex];
  
  useEffect(() => {
    if (!started || submitted) return;
    if (timeLeft <= 0) {
      handleSubmitQuiz();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  const formatTime = () => {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  useEffect(() => {
      console.log("currentQuestion", currentQuestion);
  }, [currentQuestion]);

  const handleAnswer = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };
  useEffect(() => {
    console.log("answers", answers);
  }, [answers]);
  const handleNext = () => {
    if (currentIndex < randomQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const getResultMessage = (marks) => {
    if (marks >= 8) {
      return "🎉Excellent";
    }

    if (marks >= 5) {
      return "😊Good";
    }

    return "🥲Better Luck Next Time";
  };

  const handleSubmitQuiz = () => {
    let totalScore = 0;

    randomQuestions.forEach((question, index) => {
      if (answers[index] === question.correct) {
        totalScore++;
      }
    });

    setScore(totalScore);

    const oldResults = JSON.parse(localStorage.getItem("quizResults")) || [];

    const resultData = {
      id: Date.now(),
      userName: user?.name,
      email: user?.email,
      score: totalScore,
      totalQuestions: randomQuestions.length,
      result: getResultMessage(totalScore),
      submittedAt: new Date().toLocaleString(),
    };
    oldResults.push(resultData);
    localStorage.setItem("quizResults", JSON.stringify(oldResults));
    setSubmitted(true);
  };

  useEffect(() => {
    console.log("in");
  }, []);

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="bg-white w-full max-w-2xl rounded-[30px] shadow-2xl p-10 text-center">
          <p className="uppercase tracking-[5px] text-amber-500 text-sm font-bold">
            Quiz Completed
          </p>

          <h1 className="text-7xl font-black mt-4">
            {score}/{randomQuestions.length}
          </h1>

          <p className="mt-6 text-3xl font-black">{getResultMessage(score)}</p>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="bg-white w-full max-w-2xl rounded-[30px] shadow-2xl p-10 text-center">
          <p className="uppercase tracking-[5px] text-amber-500 text-sm font-bold">
            Welcome
          </p>

          <h1 className="text-5xl font-black mt-4">Ready For The Quiz?</h1>

          <p className="mt-5 text-black/60 text-lg">
            10 Random Questions • 5 Minutes
          </p>

          <button
            onClick={() => setStarted(true)}
            className="mt-8 bg-amber-500 hover:bg-amber-600 transition-all text-white px-10 py-4 rounded-2xl font-bold text-lg"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pt-32 px-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <div>
          <p className="uppercase tracking-[4px] text-amber-500 text-sm font-bold">
            Question {currentIndex + 1}/{randomQuestions.length}
          </p>

          <h1 className="text-4xl font-black mt-3 leading-tight">
            {currentQuestion.question}
          </h1>
        </div>

        <div className="bg-white shadow-lg rounded-2xl px-6 py-4 min-w-[150px]">
          <p className="text-black/50 text-sm">Time Left</p>

          <h2 className="text-4xl font-black">{formatTime()}</h2>
        </div>
      </div>


      <div className="space-y-5">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 text-lg font-semibold
              ${
                answers[currentIndex] === index
                  ? "border-amber-500 bg-amber-50"
                  : "border-black/10 bg-white hover:border-amber-300"
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        {currentIndex === randomQuestions.length - 1 ? (
          <button
            onClick={handleSubmitQuiz}
            className="bg-green-500 hover:bg-green-600 transition-all text-white px-10 py-4 rounded-2xl font-bold text-lg"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-amber-500 hover:bg-amber-600 transition-all text-white px-10 py-4 rounded-2xl font-bold text-lg"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
};

export default User;
