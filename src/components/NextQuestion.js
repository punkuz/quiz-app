export default function NextQuestion({ dispatch, answer, questions, index }) {
  if(answer === null) return null;
  return (
    <button className="btn btn-ui" onClick={() => dispatch({ type: "NEXT_QUESTION" })}>
      {questions.length - 1 === index ? "Finish" : "Next Question"}
    </button>
  )
}
