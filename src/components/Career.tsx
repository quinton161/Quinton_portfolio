import "./styles/Career.css";
const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>JNR Software Developer</h4>
                <h5>Uncommon.org</h5>
              </div>
              <h3>2024–NOW</h3>
            </div>
            <p>
              Front-end and back-end development of responsive, user-friendly
              web applications, including Uncommon Attendance — a React +
              Convex time-tracking app with live presence, weekly/monthly
              views, and session-based timesheets, deployed on Vercel.
              Migrated core products from Firebase to Convex, focusing on
              clean UI, performance, and maintainable code.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intern</h4>
                <h5>Platinum IT Solutions</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              IT internship in Bulawayo, Zimbabwe, gaining hands-on experience
              in technical support and IT operations.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Web Dev & IT Support</h5>
              </div>
              <h3>—</h3>
            </div>
            <p>
              Design and build responsive websites for clients — from landing
              pages to full business sites — alongside IT support and
              automation services. Self-taught through freeCodeCamp (Front
              End Development, Responsive Web Design, JavaScript Algorithms &
              Data Structures, Back End Development and APIs).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Career;