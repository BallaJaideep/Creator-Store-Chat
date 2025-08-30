// import { createContext, useState } from "react";
// import runChat from "../config/gemini";

// export const Context = createContext();

// const ContextProvider = (props)=>{

    
//     const [input, setInput] = useState("");
//     const [recentPrompt, setRecentPrompt] = useState("");
//     const [prevPrompts, setPrevPrompts] = useState([]);
//     const [showResult, setShowResult] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [resultData, setResultData] = useState("");
//     const delayPara = (index, nextWord) =>{
//         setTimeout(function () {
//             setResultData(prev=>prev+nextWord);
//         },75*index)
//     }

//     const onSent = async (prompt) =>{
//         setResultData("")
//         setLoading(true)
//         setShowResult(true)
//         setRecentPrompt(input)
//         setPrevPrompts(prev=>[...prev,input])
//         const response = await runChat(input)
//         let responseArray = response.split("**");
//         let newResponse;
//         for(let i=0; i<responseArray.length; i++)
//         {
//             if(i === 0 || i%2 !==1) {
//                 newResponse += responseArray[i];
//             }
//             else{
//                 newResponse += "<b>"+responseArray[i]+"</b>";
//             }
//         }
//         let newResponse2 = newResponse.split("*").join("</br>")
//         let newResponseArray = newResponse2.split(" ");
//         for(let i=0; i<newResponseArray.length;i++)
//         {
//             const nextWord = newResponseArray[i];
//             delayPara(i,nextWord+" ")
//         }
//         setLoading(false)
//         setInput("")
//     }


//     const contextValue = {
//         prevPrompts,
//         setPrevPrompts,
//         onSent,
//         setRecentPrompt,
//         recentPrompt,
//         showResult,
//         loading,
//         resultData,
//         input,
//         setInput,
//     }

//     return(
//         <Context.Provider value = {contextValue}>
//             {props.children}
//         </Context.Provider>
//     )
// }

// export default ContextProvider
import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Function to display response word by word
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  // Main function to send a prompt
  const onSent = async (promptText) => {
    const prompt = promptText || input; // Use passed prompt or input
    if (!prompt) return;

    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompt(prompt);
    setPrevPrompts((prev) => [...prev, prompt]);

    try {
      const response = await runChat(prompt);

      // Format response with bold text for '**' and line breaks for '*'
      const responseArray = response.split("**");
      let formatted = "";
      for (let i = 0; i < responseArray.length; i++) {
        formatted += i % 2 === 1 ? `<b>${responseArray[i]}</b>` : responseArray[i];
      }
      const finalResponse = formatted.split("*").join("</br>");
      const words = finalResponse.split(" ");

      // Display words gradually
      words.forEach((word, idx) => delayPara(idx, word + " "));
    } catch (err) {
      console.error("Error in onSent:", err);
      setResultData("Oops! Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  const contextValue = {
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
  };

  return <Context.Provider value={contextValue}>{props.children}</Context.Provider>;
};

export default ContextProvider;
