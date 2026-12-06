import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/Axios";

const Home = () => {
    const navigate = useNavigate();

    const [apiKey, setApiKey] = useState("");
    const [loading, setLoading] = useState(false);

    const saveApiKey = async () => {
        try {
            setLoading(true);

            await API.post("/api/interview/api-key", {
                apiKey,
            });

            alert("API Key saved successfully!");
            setApiKey("");
        } catch (err) {
            console.log(err);
            alert(err.response?.data?.message || "Failed to save API key");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await API.get("/api/auth/logout");
            navigate("/login");
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white">

            <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 border-b border-gray-800">
                <h1 className="text-2xl font-bold text-blue-500">
                    MERN Auth App
                </h1>

                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/interview")}
                        className="bg-green-600 px-5 py-2 rounded-lg"
                    >
                        Interview
                    </button>

                    <button
                        onClick={() => navigate("/report")}
                        className="bg-green-600 px-5 py-2 rounded-lg"
                    >
                        Report
                    </button>

                    <button
                        onClick={handleLogout}
                        className="bg-red-600 px-5 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <div className="flex flex-col items-center justify-center h-[80vh]">

                <div className="bg-gray-900 p-8 rounded-xl w-125 shadow-lg">

                    <h2 className="text-3xl font-bold mb-6">
                        Google AI API Key
                    </h2>

                    <p className="text-gray-400 mb-4">
                        Paste your Google AI Studio API Key below.
                    </p>

                    <input
                        type="password"
                        placeholder="AIzaSy..."
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 mb-4 outline-none focus:border-blue-500"
                    />

                    <button
                        onClick={saveApiKey}
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg"
                    >
                        {loading ? "Saving..." : "Save API Key"}
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Home;