import * as Yup from "yup";

export const DEFAULT_QUE = [
  {
    id: 1,
    question: "Which anime features the character Naruto Uzumaki?",
    options: ["Bleach", "One Piece", "Naruto", "Death Note"],
    correct: 2,
  },
  {
    id: 2,
    question: "Who is known as the “God of Thunder” in Marvel movies?",
    options: ["Iron Man", "Thor", "Hulk", "Loki"],
    correct: 1,
  },
  {
    id: 3,
    question: "Which movie features the quote “I am inevitable”?",
    options: [
      "Avengers: Endgame",
      "Iron Man",
      "Thor Ragnarok",
      "Doctor Strange",
    ],
    correct: 0,
  },
  {
    id: 4,
    question: "Who wrote the Death Note in the anime Death Note?",
    options: ["L", "Light Yagami", "Ryuk", "Near"],
    correct: 1,
  },
  {
    id: 5,
    question: "Which movie series has a school called Hogwarts?",
    options: ["Twilight", "Harry Potter", "Narnia", "Percy Jackson"],
    correct: 1,
  },
  {
    id: 6,
    question: "Which anime is famous for the attack “Kamehameha”?",
    options: ["Naruto", "One Piece", "Dragon Ball Z", "Attack on Titan"],
    correct: 2,
  },
  {
    id: 7,
    question: "Who played Iron Man in the Marvel Cinematic Universe?",
    options: [
      "Chris Evans",
      "Robert Downey Jr.",
      "Tom Holland",
      "Chris Hemsworth",
    ],
    correct: 1,
  },
  {
    id: 8,
    question: "Which anime contains the character Monkey D. Luffy?",
    options: ["One Piece", "Bleach", "Tokyo Ghoul", "Demon Slayer"],
    correct: 0,
  },
  {
    id: 9,
    question: "In which movie does the character Joker appear?",
    options: ["Batman", "Superman", "Avengers", "Deadpool"],
    correct: 0,
  },
  {
    id: 10,
    question: "Which anime features giant humanoid Titans?",
    options: ["Jujutsu Kaisen", "Attack on Titan", "Blue Lock", "Chainsaw Man"],
    correct: 1,
  },
];

export const validationQuizForm = Yup.object({
  question: Yup.string()
    .min(5, "Question too short")
    .required("Question is required"),
  option1: Yup.string().required("Option 1 is required"),
  option2: Yup.string().required("Option 2 is required"),
  option3: Yup.string().required("Option 3 is required"),
  option4: Yup.string().required("Option 4 is required"),
  correct: Yup.number().required(),
});

export const validationLogin = Yup.object({
  email: Yup.string().email().required("Email is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password is required")
});

export const validationRegister = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});
