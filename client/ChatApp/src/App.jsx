import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  let [question, setQuestion] = useState("");

  let [data, setData] = useState(null);

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8000/ask", { question });

      console.log("FULL RESPONSE:", res.data);

      setData(res.data.finalData);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <h1 className="text-center font-bold text-4xl">Gemini AI Chat App</h1>

      <div className="max-w-[1320px] border-1 mx-auto grid grid-cols-[30%_auto] gap-5 p-5 bg-blue-300">
        <form onSubmit={handleSubmit} action="" className="shadow-lg p-4">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            name=""
            id=""
            className="w-[100%] p-3 h-[200px] border-1"
          ></textarea>
          <button className="bg-[#111115] text-white w-[100%] py-2  bg-red-500 ">
            Create Content
          </button>
        </form>

        <div className="border border-[#ccc]">
          <div className="h-[300px] overflow-y-scroll p-3 bg-green-500">
            {data && <pre className="whitespace-pre-wrap">{data}</pre>}
          </div>
        </div>

        <h2>Created By Praveen Sharma</h2>
        <h3>pkpravensh@gmail.com</h3>
      </div>
    </>
  );
}

export default App;
