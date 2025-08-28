import React from "react";
import "./About.css";

import user1 from "../../assets/user1.png";
import user2 from "../../assets/user2.png";

function About() {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">
        What customers say about <span>GREEMIND?</span>
      </h2>

      <div className="testimonial-cards">
        {/* Avis client 1 */}
        <div className="testimonial-card">
          <p className="testimonial-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis.
          </p>
          <div className="testimonial-footer">
            <img src={user1} alt="Customer 1" className="testimonial-avatar" />
            <div className="testimonial-info">
              <div className="testimonial-header">
              <p className="testimonial-name">John Doe  </p>
              <p className="testimonial-role">youtuber</p>
            </div>
              
              <p className="testimonial-rating">⭐ 4.5</p>
              
            </div>
          </div>
        </div>

        {/* Avis client 2 */}
        <div className="testimonial-card">
          <p className="testimonial-text">
            Class aptent taciti sociosqu ad litora torquent per conubia
            nostra, per inceptos himenaeos.
          </p>
          <div className="testimonial-footer">
            <img src={user2} alt="Customer 2" className="testimonial-avatar" />
            <div className="testimonial-info">
              <div className="testimonial-header">
              <p className="testimonial-name">Jane Doe  </p> 
              <p className="testimonial-role">youtuber</p>
              </div>
              <p className="testimonial-rating">⭐ 4.8</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
  );
}

export default About;
