
export default function Finish({ points, totalPoints, onPlayAgain }) {
  return (
    <div className="results">
      <h2>Quiz Finished!</h2>
      <p className="result">
        You scored <strong>{points}</strong> out of <strong>{totalPoints}</strong> points.
      </p>
      <button className="btn btn-ui" onClick={onPlayAgain}>
        Play Again
      </button>
    </div>
  )
}
  