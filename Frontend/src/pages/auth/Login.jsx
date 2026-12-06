import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/Axios"

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };
    const navigate=useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/auth/login", formData);

            navigate("/")
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8">
                <h1 className="text-3xl font-bold text-center text-white">
                    Welcome Back
                </h1>

                <p className="text-center text-gray-400 mt-2 mb-8">
                    Login to your account
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-300 mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 transition duration-200 rounded-lg text-white font-semibold"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-500 hover:text-blue-400"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;