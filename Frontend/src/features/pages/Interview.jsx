import React, { useState } from "react";
import API from "../../services/Axios"
import {  useNavigate } from "react-router-dom";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB

const Interview = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState(null);
  const [selfDescription, setSelfDescription] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");

  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Maximum file size is 3 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      return setError("Please upload your resume.");
    }

    if (!selfDescription.trim()) {
      return setError("Please enter your self description.");
    }

    if (!jobDescription.trim()) {
      return setError("Please enter the job description.");
    }

    setError("");
    setLoading(true)
    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("selfDescription", selfDescription);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await API.post("/api/interview", formData)
      navigate("/report")
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-3xl bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-800">

        <h1 className="text-3xl font-bold text-white text-center">
          AI Interview Strategy Generator
        </h1>

        <p className="text-gray-400 text-center mt-2">
          Upload your resume and provide the required details.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mt-8"
        >

          {/* Resume Upload */}

          <div>
            <label className="block text-gray-300 mb-2 font-medium">
              Resume (PDF, Max 3 MB)
            </label>

            <input
              type="file"
              accept=".pdf"
              onChange={handleResumeChange}
              disabled={loading}
              className="block w-full rounded-lg border border-gray-700 bg-gray-800 text-gray-300 file:bg-indigo-600 file:text-white file:border-0 file:px-4 file:py-2 file:mr-4 file:rounded-lg cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            />

            {resume && (
              <p className="text-green-400 text-sm mt-2">
                {resume.name}
              </p>
            )}
          </div>

          {/* Self Description */}

          <div>
            <label className="block text-gray-300 mb-2 font-medium">
              Self Description
            </label>

            <textarea
              rows={5}
              value={selfDescription}
              onChange={(e) => setSelfDescription(e.target.value)}
              disabled={loading}
              placeholder="Tell us about yourself..."
              className="w-full rounded-lg bg-gray-800 border border-gray-700 p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none resize-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {/* Job Description */}

          <div>
            <label className="block text-gray-300 mb-2 font-medium">
              Job Description
            </label>

            <textarea
              rows={8}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              disabled={loading}
              placeholder="Paste the job description here..."
              className="w-full rounded-lg bg-gray-800 border border-gray-700 p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 outline-none resize-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-700 disabled:cursor-not-allowed transition py-3 rounded-lg text-white font-semibold"
          >
            {loading ? "Generating..." : "Generate Interview Strategy"}
          </button>

        </form>
        
      </div>
    </div>
  );
};

export default Interview;