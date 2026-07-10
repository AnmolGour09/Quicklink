import { useState } from "react";

const ResultCard = ({ shortUrl }) => {

    const [copied, setCopied] = useState(false);

    if (!shortUrl) return null;

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(shortUrl);

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 2000);
    };

    return (

        <div className="mt-8 p-4 bg-slate-700 rounded-lg">

            <p className="text-gray-300">
                Short URL
            </p>

            <div className="flex justify-between items-center mt-2">

                <a
                    href={shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-400 break-all"
                >
                    {shortUrl}
                </a>

                <button
                    onClick={copyToClipboard}
                    className="ml-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                    {copied ? "Copied!" : "Copy"}
                </button>

            </div>

        </div>

    );
};

export default ResultCard;