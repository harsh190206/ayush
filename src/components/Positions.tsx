import "./styles/Positions.css";
import { profile } from "../data/profile";

const Positions = () => {
  return (
    <div className="positions-section section-container">
      <div className="positions-container">
        <h2>
          My <span>positions</span>
          <br /> of Responsibility
        </h2>
        <div className="positions-info">
          <div className="positions-timeline">
            <div className="positions-dot"></div>
          </div>
          {profile.positions.map((item, index) => {
            const [title, description] = item.split("|");
            return (
              <div className="positions-info-box" key={index}>
                <div className="positions-info-in">
                  <div className="positions-role">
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

export default Positions;
