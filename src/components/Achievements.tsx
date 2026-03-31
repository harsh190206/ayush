import "./styles/Achievements.css";
import { profile } from "../data/profile";

const Achievements = () => {
  return (
    <div className="achievements-section section-container">
      <div className="achievements-container">
        <h2>
          My <span>achievements</span>
          <br /> & Awards
        </h2>
        <div className="achievements-info">
          <div className="achievements-timeline">
            <div className="achievements-dot"></div>
          </div>
          {profile.achievements.map((item, index) => {
            const parts = item.split("|");
            const title = parts.length > 1 ? parts[0] : item.split("–")[0].trim();
            const description = parts.length > 1 ? parts[1] : item;
            return (
              <div className="achievements-info-box" key={index}>
                <div className="achievements-info-in">
                  <div className="achievements-award">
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

export default Achievements;
