import { useContext, useState } from "react";

import Button from "./buttons.jsx";
import { DataContext} from "../src/App.jsx";

export default function Main() {
    const { QuizData, index, Previous, Next, answer, userAns} = useContext(DataContext)

    return (
        <main>
            <div>
                <p>{QuizData[index].q}</p> 
            </div>
            <form action={answer} id="quiz-form">
            {
                (QuizData[index].options).map((option) => (
                    <div key={option} >
                        <input type="radio" value={option} name="choice" />
                        <label>{option}</label>
                    </div>
                
                ))
            }
            </form>
           <Button  
                Previous={Previous} 
                Next={Next} 
                index={index}
                QuizData={QuizData}
                answer={answer}
                userAns={userAns}
            />
        </main>
       
        
    )
}