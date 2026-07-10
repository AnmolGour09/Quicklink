import { useState } from "react";

const UrlForm = ({ onShorten }) => {

    const [url, setUrl] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!url.trim()) {
            alert("Enter URL");
            return;
        }

        onShorten(url);

        setUrl("");
    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full p-4 rounded-lg border border-gray-700 bg-slate-700 text-white outline-none"
            />

            <button
                type="submit"
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
            >
                Shorten URL
            </button>

        </form>

    );

};

export default UrlForm;