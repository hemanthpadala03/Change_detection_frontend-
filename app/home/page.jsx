"use client";

export default function MainHomePage() {
  return (
    <div className="main-home">
      <div className="intro-section">
        <h1>Welcome to AI-Powered Change Detection</h1>
        <p>
          Upload two images to detect changes using a U-Net with ASPP model. View
          results, learn about the algorithm, and credit the developers.
        </p>
        <div className="cta-buttons">
          <a href="/upload" className="cta-btn">Get Started</a>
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

      <div className="about-section">
        <h2>About the Technology</h2>
        <p>
          Our AI tool uses a custom U-Net model with ASPP and a bottleneck layer for improved
          segmentation and change detection. This approach provides robust results even with subtle
          differences between images.
        </p>
        <a href="/about" className="cta-btn">Read More</a>
      </div>

      <style jsx>{`
        .main-home {
          background-color: #000;
          color: #fff;
          padding: 30px 20px;
          font-family: 'Arial', sans-serif;
        }

        .intro-section {
          text-align: center;
          margin-bottom: 50px;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.2);
        }

        h1 {
          font-size: 3rem;
          margin-bottom: 20px;
          font-weight: bold;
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
          text-align: center;
          box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .feature:hover {
          transform: translateY(-5px);
          box-shadow: 0px 8px 30px rgba(0, 0, 0, 0.3);
        }

        .feature h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          font-weight: bold;
        }

        .about-section {
          text-align: center;
          margin-bottom: 50px;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.2);
        }

        .about-section p {
          font-size: 1.1rem;
          max-width: 900px;
          margin: 0 auto 30px;
        }

        .about-section .cta-btn {
          margin-top: 20px;
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem;
          }

          .cta-btn {
            padding: 12px 24px;
            font-size: 1rem;
          }

          .features-grid {
            grid-template-columns: 1fr 1fr;
          }

          .feature h3 {
            font-size: 1.2rem;
          }

          .about-section p {
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          h1 {
            font-size: 2rem;
          }

          .cta-btn {
            padding: 10px 20px;
            font-size: 0.9rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .feature h3 {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
}
