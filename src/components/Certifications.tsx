import "./styles/Certifications.css";
import { profile } from "../data/profile";

const Certifications = () => {
  return (
    <div className="certifications section-container">
      <h2>Certifications</h2>
      <div className="certifications-grid">
        {profile.certifications.map((cert, index) => (
          <div className="certification-card" key={index}>
            <div className="cert-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                <polyline points="13 2 13 9 20 9"></polyline>
                <path d="M9 12l2 2 4-4"></path>
              </svg>
            </div>
            <h3>{cert}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
