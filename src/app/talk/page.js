"use client"
import React, { useState } from "react";


function App() {
    const [text, setText] = useState("");
    const [response, setResponse] = useState("");

    const handleSubmit = async () => {
        if (!text.trim()) {
            alert("Please enter some text!");
            return;
        }

        try {
            const res = await fetch("https://talk.mypaylink.in/send-to-shortcut", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ input: text }),
            });

            const data = await res.json();

            if (res.ok) {
                setResponse(data.message);
            } else {
                setResponse(`Error: ${data.error}`);
            }
        } catch (error) {
            console.log(error)
            setResponse(`Error: ${error.message}`);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
                    Send Text to Shortcut
                </h1>
                <input
                    type="text"
                    placeholder="Enter text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full p-3 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                />
                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                >
                    Send
                </button>
                {response && (
                    <p className="mt-4 text-center text-gray-700">
                        {response}
                    </p>
                )}
            </div>
        </div>
    );
}

export default App;