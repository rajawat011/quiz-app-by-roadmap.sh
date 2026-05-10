import { useState , createContext} from 'react'
import './App.css'


import QuizData from "../public/data/quiz"
import Main from "../components/main"

const DataContext = createContext()

function App() {

  const [index, setIndex] = useState(0)
  const [userAns , setUserAns] =useState([])


  function Previous () {
    setIndex(prev => prev -1 )
  }

  function Next () {
    setIndex (prev => prev +1 )
  }

  function answer(formData) {
    const userguess = formData.get("choice")
    setUserAns ( prev => [
      ...prev,  
      {
        a: userguess,
        id: QuizData[index].id
      }
    ])
  }

   
  return (
    <>  
    <DataContext.Provider value={{index, QuizData, Next, Previous, answer, userAns}}>
      <Main />
    </DataContext.Provider>
     
    </>
   
  )

}

export  {DataContext}

export default App
