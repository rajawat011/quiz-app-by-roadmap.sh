
import { useContext, useState } from "react";
import { DataContext} from "../src/App.jsx";

export default function Button() {

    const { QuizData, index, Previous, Next, answer, userAns} = useContext(DataContext)

    function checksubmit () {
        for(let i = 0 ; i <= userAns.length ; i++ ) {
            if(QuizData[index].id === userAns[i]?.id) {
                return true
            }
        }
        return false
    }

    
    return (
        <footer>
            {
                index !== 0 ?
                <button onClick={() => Previous()}>Previous</button>
                :
                null
            }
          

            <button 
                type="submit" 
                form="quiz-form" 
                disabled={checksubmit()}>Submit
            </button>

            {
                index+1 !== QuizData.length ?
                <button onClick={() => Next()} >Next</button>
                :
                null

            }
           
        </footer>
    )
}