import { createContext, useState } from "react";
import runGemini from "../config/gemini";



export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setInput] = useState("")
    const [recentPrompt, setRecentPrompt] = useState("")
    const [prevPrompts, setPrevPrompts] = useState([])
    const [showResult, setShowResult] = useState(false)
    const [loading, setLoading] = useState(false)
    const [resultData, setResultData] = useState("")

    


   

    const newChat = () => {
        setLoading(false)
        setShowResult(false)
    }


    const onSent = async (prompt) => {

        setResultData("")
        setLoading(true)
        setShowResult(true)
        let response;
        if (prompt !== undefined) {
            response = await runGemini(prompt);
            setRecentPrompt(prompt);
            let result = "";
              for await (const chunk of response) {
                    result=result+chunk.text;
                }
                console.log(result);
                setResultData(result)
        }
        else{
            setPrevPrompts(prev=>[...prev, input])
            setRecentPrompt(input)
            response = await runGemini(input)
            let result = "";
              for await (const chunk of response) {
                    result=result+chunk.text;
                }
                console.log(result);
                setResultData(result)
        }
        
        setLoading(false)
        setInput("")

    }

    const contextvalue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat


    }

    return (
        <Context.Provider value={contextvalue}>
             {props.children}
        </Context.Provider>
    )
}

export default ContextProvider ;