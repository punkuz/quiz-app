export default function Progress({ index, totalQuestions, answer, points, totalPoints }) {
  return (
    <div className='progress'>
      <progress value={index + Number(answer !== null)} max={totalQuestions}></progress>
      <p>
        Question <strong>{index + 1}</strong> / <strong>{totalQuestions}</strong>
      </p>
      <p>
        Points: <strong>{points}</strong> / <strong>{totalPoints}</strong>
      </p>
    </div>
  );
}
