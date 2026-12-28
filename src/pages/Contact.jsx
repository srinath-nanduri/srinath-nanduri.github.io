// import "./Contact.css";
// import profileImage from "../assets/myp.jpeg";

// function Contact() {
//   return (
//     <div className="contact-container">
//       <a href="/" aria-label="Go to About Me page">
//       <img
//         src={profileImage}
//         alt="My Profile"
//         className="profile-image"
//         href="/"
//       />
//       </a>

      

//     </div>



//   );
// }

// export default Contact;



import "./Contact.css";
import profileImage from "../assets/myp.jpeg";

function Contact() {
  const socials = [
    {
      name: "LinkedIn",
      icon: "src/assets/linkedin.svg",
      link: "https://www.linkedin.com/in/srinath-nanduri-847991173/"
    },
    {
      name: "GitHub",
      icon: "src/assets/github.svg",
      link: "https://github.com/srinath-nanduri"
    },
    {
      name: "Email",
      icon: "src/assets/gmail.svg",
      link: "mailto:srinathnasa123@gmail.com"
    },
    {
      name: "Goodreads",
      icon: "src/assets/goodreads.svg",
      link: "https://goodreads.com/martinnandu"
    },
    {
      name: "LeetCode",
      icon: "src/assets/leetcode.svg",
      link: "https://leetcode.com/u/martinnandu/"
    },
    {
      name: "CodeCrafters",
      icon: "src/assets/codecrafterslogo.svg",
      link: "https://app.codecrafters.io/users/srinath-nanduri"
    }
  ];

  return (
    <div className="contact-container">

      {/* Profile Image */}
      <a href="/about" aria-label="Go to About Me page">
        <img
          src={profileImage}
          alt="My Profile"
          className="profile-image"
        />
      </a>

      <h2>Let's Connect!</h2>
      <p className="contact-subtitle">
        Find me around the internet.
      </p>

      {/* Social Links */}
      <div className="social-links">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.link}
            target={social.name === "Email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="social-link"
            aria-label={social.name}
            title={social.name}
          >
            <img src={social.icon} alt="" />
            <span>{social.name}</span>
          </a>
        ))}
      </div>

    </div>
  );
}

export default Contact;
