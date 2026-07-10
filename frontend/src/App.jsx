import { useState } from "react";
import UrlForm from "./components/UrlForm";
import ResultCard from "./components/ResultCard";
import API from "./services/api";

function App() {

  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = async (url) => {
    try {

      const response = await API.post("/url/shorten", {
        url
      });

      const short =
        `https://quicklink-backend-f6xy.onrender.com/${response.data.shortCode}`;

      setShortUrl(short);

    } catch (error) {

      console.log(error);
      alert("Something went wrong");

    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">

      <div className="bg-slate-800 p-8 rounded-xl shadow-xl w-full max-w-2xl">

        <h1 className="text-4xl font-bold text-center text-white mb-2">
          QuickLink 🔗
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Paste your long URL and get a short one instantly.
        </p>

        <UrlForm onShorten={handleShorten} />

        <ResultCard shortUrl={shortUrl} />

      </div>

    </div>
  );
}

export default App;
