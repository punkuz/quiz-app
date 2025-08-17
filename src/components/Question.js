export default function Question({ question, dispatch, answer }) {
  const hasAnswered = answer !== null;

  return (
    <div>
      <h4>{question.question}</h4>
      {/* the correct option is {question.correctOption} */}
      <div className='options'>
        {question.options.map((option, index) => {
          const classes = ["btn", "btn-option"];

          // Mark the chosen answer
          if (index === answer) classes.push("answer");

          if (hasAnswered) {
            // Highlight the correct option
            if (index === question.correctOption) {
              classes.push("correct");
            } else {
              // Mark the wrong answer if this is the selected but incorrect option
              classes.push("wrong");
            }
          }

          return (
            <button
              key={index}
              className={classes.join(" ")}
              onClick={() => dispatch({ type: "ANSWER", payload: index })}
              disabled={hasAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
