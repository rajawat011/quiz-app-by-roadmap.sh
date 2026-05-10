import QuizData from "../public/data/quiz";
import { useState } from "react";

export default function Button( {Previous, Next, index, QuizData, userAns }) {

    const disable = QuizData[index].options.includes(userAns[index])


    return (
        <footer>
            <button onClick={() => Previous()} disabled={index === 0 ? true : false }>Previous</button>
            <button type="submit" form="quiz-form" disabled={disable ? true : false} >Submit</button>
            <button onClick={() => Next()}  disabled={index+1 === QuizData.length ? true : false }>Next</button>
        </footer>
    )
}