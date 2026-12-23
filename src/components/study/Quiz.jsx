import React, { useState } from "react";
import { Target, Check, AlertCircle } from "lucide-react";
export default function Quiz({ exp, onComplete }) {
  const [answer, setAnswer] = useState(null);
  return (
    <div className="quiz surface">
      <div className="subheading">
        <Target size={19} />
        <h3>Check your understanding</h3>
      </div>
      <p>{exp.question}</p>
      <div className="answer-options">
        {exp.answers.map((a, i) => (
          <button
            key={i}
            className={
              "answer " +
              (answer === i ? (i === exp.correct ? "correct" : "wrong") : "")
            }
            onClick={() => {
              setAnswer(i);
              if (i === exp.correct) onComplete?.();
            }}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {a}
            {answer === i &&
              (i === exp.correct ? (
                <Check size={16} />
              ) : (
                <AlertCircle size={16} />
              ))}
          </button>
        ))}
      </div>
      {answer !== null && (
        <div
          className={"feedback " + (answer === exp.correct ? "good" : "warn")}
        >
          <b>
            {answer === exp.correct
              ? "Correct reasoning"
              : "Not quite — here is why"}
          </b>
          <p>{exp.reason}</p>
          {answer !== exp.correct && (
            <small>Try again using the rule above.</small>
          )}
        </div>
      )}
    </div>
  );
}
