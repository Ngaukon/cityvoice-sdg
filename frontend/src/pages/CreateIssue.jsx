// src/pages/CreateIssue.jsx
import { useState } from "react";
import API from "../api";

const CreateIssue = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let mediaData = {};

      // 1️⃣ Upload file first (if provided)
      if (file) {
        const formData = new FormData();
        formData.append("media", file);

        const uploadRes = await API.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        mediaData = {
          media: uploadRes.data.filePath,
          mediaType: uploadRes.data.mediaType,
        };
      }

      // 2️⃣ Create the issue (includes uploaded file info)
      const res = await API.post("/issues", {
        title,
        description,
        category,
        ...mediaData,
      });

      setMessage(res.data.message);
      setTitle("");
      setDescription("");
      setCategory("");
      setFile(null);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Error creating issue");
    }
  };

  return (
    <div className="create-issue p-4 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Report an Issue</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 w-full rounded"
        />

        {/* New File Input */}
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 w-full rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>

      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
};

export default CreateIssue;