"use client";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MainHomePage() {
  const uploadRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [preview1, setPreview1] = useState<string | null>(null);
  const [preview2, setPreview2] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  // Create image previews when files are selected
  useEffect(() => {
    if (file1) {
      const objectUrl = URL.createObjectURL(file1);
      setPreview1(objectUrl);
      
      // Free memory when component unmounts
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file1]);
  
  useEffect(() => {
    if (file2) {
      const objectUrl = URL.createObjectURL(file2);
      setPreview2(objectUrl);
      
      // Free memory when component unmounts
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file2]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file1 || !file2) {
      alert("Please select both images.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to upload.");
      router.push("/login");
      return;
    }

    setIsLoading(true);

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
      setIsLoading(false);

      if (response.ok) {
        setResultUrl(`http://127.0.0.1:5000/${data.result}`);
      } else {
        if (data?.error === "Token is invalid" || data?.error === "Token is missing") {
          alert("Session expired. Please log in again.");
          localStorage.removeItem("token");
          router.push("/login");
        } else {
          alert(data?.error || "Upload failed");
        }
      }
    } catch (error) {
      setIsLoading(false);
      alert("Something went wrong. Please try again later.");
    }
  };

  const scrollToUpload = () => {
    if (uploadRef.current) {
      uploadRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`main-home ${fadeIn ? "fade-in" : ""}`}>
      <div className="intro-section">
        <h1 className="typing-effect">AI-Powered Change Detection</h1>
        <p>
          Upload two images to detect changes using a U-Net with ASPP model. View results, learn
          about the algorithm, and credit the developers.
        </p>
        <div className="cta-buttons">
          <button onClick={scrollToUpload} className="cta-btn">Get Started</button>
          <a href="/about" className="cta-btn secondary">Learn More</a>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Use Our Tool?</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>Fast & Accurate</h3>
            <p>Our AI model provides fast and precise results in detecting changes between images.</p>
          </div>
          <div className="feature">
            <h3>Easy to Use</h3>
            <p>Just upload two images and let the model do the magic. It's that simple.</p>
          </div>
          <div className="feature">
            <h3>Open-Source</h3>
            <p>Built with transparency in mind. Check out the code on our GitHub.</p>
          </div>
        </div>
      </div>

      <div className="upload-section" ref={uploadRef}>
        <h2>Upload Images</h2>
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="file-inputs">
            <div className="file-upload">
              <label>Upload Image 1</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0] || null;
                  setFile1(selectedFile);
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
                  const selectedFile = e.target.files?.[0] || null;
                  setFile2(selectedFile);
                  setResultUrl("");
                }}
              />
            </div>
          </div>
          <button type="submit">Upload</button>
        </form>

        <div className="image-preview">
          <div className="input-images">
            {preview1 && (
              <div className="image-container">
                <h4>Image 1</h4>
                <img src={preview1} alt="Image 1" />
              </div>
            )}
            {preview2 && (
              <div className="image-container">
                <h4>Image 2</h4>
                <img src={preview2} alt="Image 2" />
              </div>
            )}
          </div>

          {resultUrl && !isLoading && (
            <div className="result">
              <h3>Result Image:</h3>
              <img src={resultUrl} alt="Change Detection Result" className="result-image" />
            </div>
          )}
        </div>

        {isLoading && (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Processing your images...</p>
          </div>
        )}
      </div>

      <div className="about-section">
        <h2>About the Technology</h2>
        <p>
          Our AI tool uses a custom U-Net model with ASPP and a bottleneck layer for improved
          segmentation and change detection. This approach provides robust results even with subtle
          differences between images.
        </p>
        <div className="cta-btn-container">
          <a href="/about" className="cta-btn">Read More</a>
        </div>
      </div>

      <style jsx>{`
        .main-home {
          background-color: #000;
          color: #fff;
          padding: 30px 20px;
          font-family: 'Arial', sans-serif;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1.5s ease, transform 1.5s ease;
        }

        .main-home.fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        .intro-section,
        .about-section {
          text-align: center;
          margin-bottom: 50px;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.2);
        }
        .upload-section {
          padding: 2rem;
          background-color: #121212;
          color: #fff;
          border-radius: 1rem;
          margin: 2rem auto;
          max-width: 900px;
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.05);
        }

        .upload-title {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .upload-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .file-inputs {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .file-label {
          background-color: #1e1e1e;
          padding: 1rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
          flex: 1;
          text-align: center;
        }

        .file-label:hover {
          background-color: #2a2a2a;
        }

        .file-label input {
          display: none;
        }

        .submit-btn {
          padding: 0.75rem 1.5rem;
          background-color: #00bcd4;
          color: #000;
          border: none;
          border-radius: 0.5rem;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 1rem;
          align-self: center;
        }

        .submit-btn:hover {
          background-color: #00acc1;
        }

        .previews {
          display: flex;
          justify-content: space-around;
          margin-top: 2rem;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .result {
          margin-top: 2rem;
          text-align: center;
        }

        .loader {
          margin-top: 2rem;
          text-align: center;
          font-style: italic;
        }

        .fade-in {
          animation: fadeIn 0.6s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }


        .typing-effect {
          font-size: 5rem;
          font-weight: bold;
          display: inline-block;
          color: #32CD32;
          border-right: 3px solid #32CD32;
          white-space: nowrap;
          overflow: hidden;
          width: 0;
          animation: typing 3s steps(40) 1 normal both, blink 0.75s step-end infinite;
        }

        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
        }

        @keyframes blink {
          50% { border-color: transparent; }
        }

        p {
          font-size: 1.2rem;
          margin-bottom: 30px;
          max-width: 800px;
          margin: 0 auto;
        }

        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 20px;
        }

        .cta-btn {
          padding: 15px 30px;
          background-color: #0070f3;
          color: white;
          border-radius: 8px;
          text-decoration: none;
          font-size: 1.1rem;
          transition: background-color 0.3s, transform 0.3s;
        }

        .cta-btn:hover {
          background-color: #0059c1;
          transform: translateY(-2px);
        }

        .cta-btn.secondary {
          background-color: #444;
        }

        .cta-btn.secondary:hover {
          background-color: #666;
        }

        .features-section {
          text-align: center;
          margin-bottom: 60px;
        }

        h2 {
          font-size: 2.5rem;
          margin-bottom: 40px;
          font-weight: bold;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .feature {
          background-color: #222;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .feature:hover {
          transform: translateY(-5px);
          box-shadow: 0px 8px 30px rgba(0, 0, 0, 0.3);
        }

        .upload-section {
          background-color: #111;
          padding: 40px 20px;
          border-radius: 12px;
          margin-bottom: 60px;
          text-align: center;
        }

        .upload-form {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
        }

        .file-inputs {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .file-upload label {
          display: block;
          margin-bottom: 5px;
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
          border-radius: 8px;
          border: none;
          cursor: pointer;
        }

        button:hover {
          background-color: #0059c1;
        }

        .image-preview {
          margin-top: 20px;
        }

        .input-images {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .image-container {
          border: 1px solid #444;
          border-radius: 8px;
          padding: 10px;
          background-color: #222;
        }

        .image-container img {
          width: 300px;
          height: auto;
          max-height: 300px;
          border-radius: 8px;
          object-fit: contain;
          margin-top: 10px;
          display: block;
        }

        .result {
          margin-top: 30px;
        }

        .result-image {
          max-width: 90%;
          width: 600px;
          height: auto;
          margin-top: 20px;
          border-radius: 8px;
          border: 1px solid #444;
          padding: 10px;
          background-color: #222;
          object-fit: contain;
        }

        .loading-spinner {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .spinner {
          border: 4px solid rgba(255, 255, 255, 0.1);
          border-top: 4px solid #0070f3;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .about-section {
          text-align: center;
          padding: 40px;
          background-color: #222;
          margin-bottom: 60px;
          border-radius: 10px;
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.2);
        }

        .cta-btn-container {
          margin-top: 20px;
        }

        @media screen and (max-width: 768px) {
          .typing-effect {
            font-size: 3rem;
          }
          
          .image-container img {
            width: 100%;
            max-width: 250px;
          }
          
          .result-image {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}