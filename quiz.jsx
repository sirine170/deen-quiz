import { useState } from "react";
import "./quiz.css";

export default function Quiz() {
  const question = {
    text: "Which Prophet is mentioned the most by name in the Quran?",
    options: ["Adam", "Ibrahim", "Musa", "Muhammad"],
    correctAnswer: "Musa"
  };

  const [selected, setSelected] = useState(null);

  function handleClick(option) {
    if (selected !== null) return;
    setSelected(option);
  }

  function getButtonClass(option) {
    if (!selected) return "option";
    if (option === question.correctAnswer) return "option correct";
    if (option === selected && option !== question.correctAnswer) return "option wrong";
    return "option";
  }

  return (
    <div className="quiz-container">
      <h2>{question.text}</h2>
      {question.options.map((option) => (
        <button
          key={option}
          className={getButtonClass(option)}
          onClick={() => handleClick(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}