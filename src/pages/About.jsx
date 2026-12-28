// import "./About.css";
// import profileImage from "../assets/myp.jpeg";

// function About() {
//   return (
//     <div className="about-container">
//       <img
//         src={profileImage}
//         alt="My Profile"
//         className="profile-image"
//       />
//       <h2>Greetings, traveller! Glad you have wandered over.</h2>
//       <h2>I am Srinath Nanduri.</h2>
//       <h3>I also go by martinnandu, sri, nandu, martin.</h3>


//       <p>
//         I'm a software developer who enjoys building
//         beautiful and useful applications.
//       </p>

//       <p>Welcome to my personal website.</p>
//       <p>I am from Hyderabad and I love spaghetti 🍝 and CALL of DUTY. </p>
//       <p>I speak English, Hindi, Telugu, y también un poco de Español.</p>
//       <p>I have worked with Infosys, Maruti Suzuki, Onix, Voyaah and Brillio.</p>
//     </div>
//   );
// }

// export default About;



import { Link } from "react-router-dom";
import "./About.css";
import profileImage from "../assets/myp.jpeg";

function About() {
  return (
    <div className="about-container">
      <img
        src={profileImage}
        alt="My Profile"
        className="profile-image"
      />

      <h2>Greetings, traveller! Glad you have wandered over.</h2>
      <h2>I am Srinath Nanduri.</h2>
      <h3>I also go by martinnandu, sri, nandu, martin.</h3>

      <p>
        I'm a software developer who enjoys building
        beautiful and useful applications.
      </p>

      <p>Welcome to my personal website.</p>

      <p>
        I am from Hyderabad and I love spaghetti 🍝 and CALL of DUTY.
      </p>

      <p>
        I speak English, Hindi, Telugu, y también un poco de Español.
      </p>

      <p className="company-list">
        I have worked with{" "}
        <Link to="/infosys">Infosys</Link>,{" "}
        <Link to="/maruti-suzuki">Maruti Suzuki</Link>,{" "}
        <Link to="/onix">Onix</Link>,{" "}
        <Link to="/voyaah">Voyaah</Link> and{" "}
        <Link to="/brillio">Brillio</Link>.
      </p>
    </div>
  );
}

export default About;
