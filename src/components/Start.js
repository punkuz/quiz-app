export default function Start({ total, onStart }) {
  return (
    <div className='start'>
      <h2>Welcome to the Quiz!</h2>
      <h3>{total} questions to test your knowledge.</h3>
      <button className='btn btn-ui' onClick={onStart}>
        Start Quiz
      </button>
    </div>
  );
}
