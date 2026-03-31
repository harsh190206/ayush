import "./styles/Education.css";
import { profile } from "../data/profile";

const Education = () => {
  return (
    <div className="education-section section-container">
      <div className="education-container">
        <h2>
          My <span>education</span>
          <br /> Journey
        </h2>
        <div className="education-info">
          <div className="education-timeline">
            <div className="education-dot"></div>
          </div>
          {profile.education.map((item, index) => {
            const [title, description] = item.split("|");
            return (
              <div className="education-info-box" key={index}>
                <div className="education-info-in">
                  <div className="education-role">
                    <h4>{title}</h4>
                  </div>
                </div>
                <p>{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Education;
