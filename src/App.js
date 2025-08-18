import { useEffect, useReducer } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import Error from "./components/Error";
import Start from "./components/Start";
import Question from "./components/Question";
import NextQuestion from "./components/NextQuestion";
import Progress from "./components/Progress";
import Finish from "./components/Finish";
import Timer from "./components/Timer";

const initialState = {
  questions: [],
  status: "loading", //error | loading | ready
  index: 0,
  answer: null,
  points: 0,
};

function reducer(state, action) {
  const question = state.questions[state.index];
  const points =
    action.payload === question?.correctOption
      ? state.points + question?.points
      : state.points;
  switch (action.type) {
    // fetch questions
    case "SET_QUESTIONS":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    // data fetching failed
    case "SET_ERROR":
      return {
        ...state,
        status: "error",
      };
    //play
    case "PLAY":
      return {
        ...state,
        status: "playing",
      };
    // answer question
    case "ANSWER":
      return { ...state, answer: action.payload, points };

    case "NEXT_QUESTION":
      if (state.index + 1 === state.questions.length) {
        return {
          ...state,
          status: "finished",
        };
      }
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      };
    case "FINISH":
      return {
        ...state,
        status: "finished",
      };
    case "RESTART":
      return {
        ...initialState,
        questions: state.questions, // keep the questions
        status: "ready",
        points: 0,
        index: 0,
        answer: null,
      };
    default:
      return state;
  }
}

function App() {
  const [{ questions, status, index, answer, points }, dispatch] = useReducer(
    reducer,
    initialState
  );

  const totalQuestions = questions.length;
  const totlaPoints = questions.reduce((acc, cur) => acc + cur.points, 0);

  useEffect(() => {
    //fetch questions from json server
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://localhost:8000/questions");
        const data = await response.json();
        console.log("Fetched questions:", data);
        dispatch({ type: "SET_QUESTIONS", payload: data });
      } catch (error) {
        console.error("Error fetching questions:", error);
        dispatch({ type: "SET_ERROR" });
      }
    };
    fetchQuestions();
  }, []);
  return (
    <div className='App'>
      <Header />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <Start total={totalQuestions} onStart={() => dispatch({ type: "PLAY" })} />
        )}
        {status === "playing" && (
          <>
            <Progress
              index={index}
              totalQuestions={totalQuestions}
              totalPoints={totlaPoints}
              answer={answer}
              points={points}
            />
            <Question question={questions[index]} dispatch={dispatch} answer={answer} />
            <Timer duration={60} onTimeout={() => dispatch({ type: "FINISH" })} />
            <NextQuestion
              dispatch={dispatch}
              answer={answer}
              questions={questions}
              index={index}
            />
          </>
        )}
        {status === "finished" && (
          <Finish
            points={points}
            totalPoints={totlaPoints}
            onPlayAgain={() => dispatch({ type: "RESTART" })}
          />
        )}
      </Main>
    </div>
  );
}

export default App;
