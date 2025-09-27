"use client";

import { useEffect, useState } from "react";

export default function AboutPage() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className={`about-container ${showContent ? "show" : ""}`}>
      <section className="section hero">
        <h1 className="title">Behind the Magic ✨</h1>
        <p className="subtitle">
          An inside look at the research, technology, and creators behind this AI-powered change detection app.
        </p>
      </section>

      <section className="section method">
        <h2>🧠 Our Method: U-Net + ASPP + Bottleneck</h2>
        <p>
          This project implements a custom deep learning architecture designed for pixel-wise change detection.
          At its core, it uses a <strong>U-Net</strong> model enhanced with <strong>Atrous Spatial Pyramid Pooling (ASPP)</strong> and a
          <strong> Bottleneck</strong> to improve accuracy and feature richness.
        </p>
        <ul>
          <li><strong>U-Net:</strong> A symmetric encoder-decoder architecture built for high-resolution segmentation tasks.</li>
          <li><strong>ASPP:</strong> Allows the model to capture multi-scale information using dilated convolutions.</li>
          <li><strong>Bottleneck:</strong> Efficiently compresses learned features before reconstruction in the decoder phase.</li>
        </ul>
        <p>
          This combination empowers the model to detect even minor differences between input images — critical for
          real-world applications like remote sensing and disaster monitoring.
        </p>
      </section>

      <section className="section purpose">
        <h2>📌 Why This Project?</h2>
        <p>
          This app is built to demonstrate the working model developed as part of our ongoing research paper.
          Our goal is to create a real-time, accessible, and accurate change detection system using deep learning,
          which can bridge the gap between academic research and real-world applications.
        </p>
        <p>
          Through this full-stack platform, users can upload images, visualize changes, and review past predictions —
          all powered by a custom-trained AI model on the backend.
        </p>
      </section>

      <section className="section tech">
        <h2>💻 Tech Stack</h2>
        <ul>
          <li><strong>Frontend:</strong> Built using <strong>Next.js</strong> with a fully responsive and animated UI.</li>
          <li><strong>Backend:</strong> <strong>Flask</strong> serves the trained U-Net model via a RESTful API.</li>
          <li><strong>Model:</strong> Custom CNN based on U-Net with ASPP and bottleneck enhancements.</li>
          <li><strong>Database:</strong> <strong>MongoDB</strong> stores user login info and image metadata.</li>
          <li><strong>Storage:</strong> User input and prediction results are saved separately in a structured folder system.</li>
          <li><strong>Deployment:</strong> Frontend hosted on <strong>Vercel</strong>, backend deployed on <strong>AWS EC2</strong> or <strong>Render</strong>.</li>
        </ul>
      </section>

      <section className="section credits">
        <h2>👨‍💻 Meet the Creators</h2>
        <p>
          This app was developed by <strong>Hemanth Padala</strong> and <strong>Aarthi Musuku</strong> as part of a research-driven
          AI initiative. The aim was to combine cutting-edge neural network models with a robust full-stack web app to
          demonstrate the feasibility of AI in real-world change detection tasks.
        </p>
        <p>
          Every element — from model development to image processing, user authentication, and deployment —
          was custom-built to ensure a polished, research-grade application.
        </p>
      </section>

      <style jsx>{`
        .about-container {
          background-color: #000;
          color: #fff;
          padding: 40px 20px;
          font-family: 'Arial', sans-serif;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 1s ease, transform 1s ease;
        }

        .about-container.show {
          opacity: 1;
          transform: translateY(0);
        }

        .section {
          margin-bottom: 60px;
          text-align: center;
          padding: 20px;
          border-radius: 12px;
          background-color: #111;
          box-shadow: 0 8px 24px rgba(255, 255, 255, 0.05);
          animation: fadeIn 1s ease-out forwards;
        }

        .hero {
          animation-delay: 0.2s;
        }

        .method {
          animation-delay: 0.4s;
        }

        .purpose {
          animation-delay: 0.6s;
        }

        .tech {
          animation-delay: 0.8s;
        }

        .credits {
          animation-delay: 1s;
        }

        .title {
          font-size: 3rem;
          margin-bottom: 10px;
          color: #32CD32;
        }

        .subtitle {
          font-size: 1.4rem;
          color: #aaa;
        }

        h2 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: #00BFFF;
        }

        p,
        li {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #ccc;
        }

        ul {
          text-align: left;
          max-width: 700px;
          margin: 20px auto;
          padding-left: 20px;
        }

        li {
          margin-bottom: 10px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
