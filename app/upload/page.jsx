"use client";
import { useState } from "react";

export default function UploadPage() {
  const [file1, setFile1] = useState(null);
  const [file2, setFile2] = useState(null);
  const [resultUrl, setResultUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file1 || !file2) {
      alert("Please select both files.");
      return;
    }
  
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to upload.");
      return;
    }
  
    const formData = new FormData();
    formData.append("file1", file1);
    formData.append("file2", file2);
  
    try {
      const response = await fetch("http://127.0.0.1:5000/api/upload", {
        method: "POST",
        headers: {
          "x-access-token": token,
        },
        body: formData,
      });
  
      const data = await response.json();
  
      if (response.ok) {
        setResultUrl(`http://127.0.0.1:5000/static/${data.result}`);
      } else {
        alert(data.error || "Upload failed");
        console.error("Upload failed:", data);
      }
    } catch (err) {
      alert("Network error: Could not connect to server");
      console.error("Upload exception:", err.message);
    }
  };
  

  return (
    <div className="upload-page">
      <h2>Change Detection Upload</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="file-inputs">
          <div className="file-upload">
            <label>Upload Image 1</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setFile1(e.target.files[0]);
                setResultUrl("");
              }}
            />
          </div>
          <div className="file-upload">
            <label>Upload Image 2</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setFile2(e.target.files[0]);
                setResultUrl("");
              }}
            />
          </div>
        </div>

        <button type="submit">Upload</button>
      </form>

      <div className="image-preview">
      {file1 && (
  <div>
    <h4>Image 1</h4>
    <img src={file1 ? URL.createObjectURL(file1) : ""} alt="Image 1" />
  </div>
)}
{file2 && (
  <div>
    <h4>Image 2</h4>
    <img src={file2 ? URL.createObjectURL(file2) : ""} alt="Image 2" />
  </div>
)}
      </div>

      {resultUrl && (
        <div className="result">
          <h3>Result Image:</h3>
          <img src={resultUrl} alt="Change Detection Result" />
        </div>
      )}

      <style jsx>{`
        .upload-page {
          background-color: #000;
          color: #fff;
          min-height: 100vh;
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        h2 {
          font-size: 2.5rem;
          margin-bottom: 30px;
        }

        .upload-form {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 500px;
          gap: 20px;
          margin-bottom: 30px;
        }

        .file-inputs {
          display: flex;
          flex-direction: column;
          width: 100%;
          gap: 15px;
        }

        .file-upload label {
          margin-bottom: 5px;
          font-size: 1rem;
        }

        input[type="file"] {
          padding: 8px;
          border-radius: 6px;
          background-color: #1a1a1a;
          border: 1px solid #444;
          color: white;
        }

        button {
          padding: 12px 30px;
          background-color: #0070f3;
          color: white;
          font-size: 1rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        button:hover {
          background-color: #0059c1;
        }

        .image-preview {
          display: flex;
          gap: 30px;
          margin-top: 20px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .image-preview img {
          width: 250px;
          border-radius: 10px;
          margin-top: 10px;
          border: 2px solid #444;
        }

        .result {
          margin-top: 40px;
          text-align: center;
        }

        .result img {
          margin-top: 15px;
          width: 400px;
          max-width: 100%;
          border-radius: 10px;
          border: 2px solid #00ff88;
        }
      `}</style>
    </div>
  );
}
