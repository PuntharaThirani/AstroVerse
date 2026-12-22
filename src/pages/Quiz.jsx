
import { useState } from "react";
import {
  Brain,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  Rocket,
} from "lucide-react";
import "./Quiz.css";

const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
    explanation:
      "Mars appears reddish because iron minerals in its soil have oxidised, or rusted.",
    category: "Planets",
  },
  {
    question: "What is the closest star to Earth?",
    options: ["Sirius", "Proxima Centauri", "The Sun", "Polaris"],
    answer: "The Sun",
    explanation:
      "The Sun is our nearest star and provides the light and heat that support life on Earth.",
    category: "Stars",
  },
  {
    question: "Which is the largest planet in our Solar System?",
    options: ["Earth", "Saturn", "Neptune", "Jupiter"],
    answer: "Jupiter",
    explanation:
      "Jupiter is the largest planet in our Solar System by both diameter and mass.",
    category: "Planets",
  },
  {
    question: "What is the name of our galaxy?",
    options: [
      "Andromeda",
      "Milky Way",
      "Whirlpool Galaxy",
      "Sombrero Galaxy",
    ],
    answer: "Milky Way",
    explanation:
      "Our Solar System is located inside the Milky Way, a barred spiral galaxy.",
    category: "Galaxies",
  },
  {
    question: "Which planet has the most prominent ring system?",
    options: ["Mars", "Earth", "Saturn", "Venus"],
    answer: "Saturn",
    explanation:
      "Saturn is famous for its spectacular ring system, made mostly of ice and rocky particles.",
    category: "Planets",
  },
  {
    question: "What is a black hole?",
    options: [
      "A dark planet",
      "A region where gravity is extremely strong",
      "A dying star only",
      "An empty galaxy",
    ],
    answer: "A region where gravity is extremely strong",
    explanation:
      "A black hole is a region of spacetime with gravity so strong that nothing, not even light, can escape from inside its event horizon.",
    category: "Black Holes",
  },
  {
    question: "Which planet is famous for its Great Red Spot?",
    options: ["Jupiter", "Neptune", "Saturn", "Uranus"],
    answer: "Jupiter",
    explanation:
      "The Great Red Spot is a gigantic, long-lasting storm in Jupiter's atmosphere.",
    category: "Planets",
  },
  {
    question: "What do we call a large cloud of gas and dust in space?",
    options: ["Asteroid", "Nebula", "Comet", "Meteor"],
    answer: "Nebula",
    explanation:
      "A nebula is a vast cloud of gas and dust. Some nebulae are places where new stars form.",
    category: "Deep Space",
  },
  {
    question: "Which planet is farthest from the Sun?",
    options: ["Uranus", "Saturn", "Neptune", "Jupiter"],
    answer: "Neptune",
    explanation:
      "Neptune is the farthest recognised planet from the Sun in our Solar System.",
    category: "Planets",
  },
  {
    question: "What force keeps planets in orbit around the Sun?",
    options: ["Magnetism", "Friction", "Gravity", "Electricity"],
    answer: "Gravity",
    explanation:
      "The Sun's gravity keeps the planets in their orbits around it.",
    category: "Space Science",
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + (selectedAnswer ? 1 : 0)) / questions.length) * 100;

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    const isCorrect = option === question.answer;

    if (isCorrect) {
      setScore((previousScore) => previousScore + 1);
    }

    setAnswers((previousAnswers) => [
      ...previousAnswers,
      {
        question: question.question,
        selected: option,
        correct: question.answer,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentQuestion === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setAnswers([]);
  };

  const getResultMessage = () => {
    const percentage = (score / questions.length) * 100;

    if (percentage === 100) return "Astronomy Master!";
    if (percentage >= 70) return "Excellent Work!";
    if (percentage >= 50) return "Good Job!";
    return "Keep Exploring!";
  };

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="quiz-page">
        <div className="quiz-result">
          <div className="quiz-result-icon">
            <Trophy size={45} />
          </div>

          <span className="quiz-eyebrow">MISSION COMPLETED</span>
          <h1>{getResultMessage()}</h1>
          <p>You have completed the AstroVerse Space Quiz.</p>

          <div className="quiz-score-circle">
            <div>
              <strong>{score}/{questions.length}</strong>
              <span>Your Score</span>
            </div>
          </div>

          <h3>{percentage}% Correct Answers</h3>

          <div className="quiz-result-summary">
            <div>
              <CheckCircle2 size={19} />
              <strong>{score}</strong>
              <span>Correct</span>
            </div>

            <div>
              <XCircle size={19} />
              <strong>{questions.length - score}</strong>
              <span>Incorrect</span>
            </div>
          </div>

          <div className="quiz-review">
            <h2>Answer Review</h2>

            {answers.map((answer, index) => (
              <div className="quiz-review-item" key={index}>
                <div className="quiz-review-heading">
                  <span>Question {index + 1}</span>
                  {answer.isCorrect ? (
                    <CheckCircle2 size={18} color="#39d99a" />
                  ) : (
                    <XCircle size={18} color="#ff657c" />
                  )}
                </div>

                <p>{answer.question}</p>

                {!answer.isCorrect && (
                  <span className="quiz-correct-answer">
                    Correct answer: {answer.correct}
                  </span>
                )}
              </div>
            ))}
          </div>

          <button className="quiz-restart-btn" onClick={restartQuiz}>
            <RotateCcw size={17} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <div>
          <span className="quiz-eyebrow">TEST YOUR KNOWLEDGE</span>
          <h1>Space Quiz</h1>
          <p>Challenge yourself and discover how much you know about space.</p>
        </div>

        <div className="quiz-header-icon">
          <Brain size={35} />
        </div>
      </div>

      <div className="quiz-main">
        <div className="quiz-info-row">
          <span>
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span>{Math.round(progress)}% Completed</span>
        </div>

        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="quiz-question-card">
          <div className="quiz-question-top">
            <span className="quiz-category">{question.category}</span>
            <span className="quiz-question-number">
              QUESTION {String(currentQuestion + 1).padStart(2, "0")}
            </span>
          </div>

          <h2>{question.question}</h2>

          <div className="quiz-options">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === question.answer;

              let className = "quiz-option";

              if (selectedAnswer !== null && isCorrect) {
                className += " correct";
              } else if (isSelected && !isCorrect) {
                className += " incorrect";
              }

              return (
                <button
                  key={option}
                  className={className}
                  onClick={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null}
                >
                  <span className="quiz-option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span>{option}</span>

                  {selectedAnswer !== null && isCorrect && (
                    <CheckCircle2 className="quiz-option-status" size={19} />
                  )}

                  {isSelected && !isCorrect && (
                    <XCircle className="quiz-option-status" size={19} />
                  )}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div
              className={
                selectedAnswer === question.answer
                  ? "quiz-feedback correct-feedback"
                  : "quiz-feedback incorrect-feedback"
              }
            >
              <strong>
                {selectedAnswer === question.answer
                  ? "Correct Answer!"
                  : "Not Quite!"}
              </strong>
              <p>{question.explanation}</p>
            </div>
          )}

          <div className="quiz-question-footer">
            <span>
              <Rocket size={16} />
              AstroVerse Learning
            </span>

            <button
              className="quiz-next-btn"
              onClick={handleNext}
              disabled={selectedAnswer === null}
            >
              {currentQuestion === questions.length - 1
                ? "View Results"
                : "Next Question"}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="quiz-score-preview">
          <span>Current Score</span>
          <strong>{score} / {questions.length}</strong>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
