// import { useEffect, useRef } from "react";
// import "./NotFound.css";

// function NotFound() {
//   const gifRef = useRef(null);

//   useEffect(() => {
//     const script = document.createElement("script");

//     script.src = "https://tenor.com/embed.js";
//     script.async = true;

//     gifRef.current?.appendChild(script);

//     return () => {
//       script.remove();
//     };
//   }, []);

//   return (
//     <div className="not-found-container">
//       <div className="not-found-content">

//         <h1>404</h1>
//         <p>Oops! Looks like you're lost.</p>

//         <div
//           className="tenor-gif-embed"
//           ref={gifRef}
//           data-postid="5308454"
//           data-share-method="host"
//           data-aspect-ratio="2.00943"
//           data-width="100%"
//         >
//           <a href="https://tenor.com/view/pulp-fiction-confused-travolta-where-lost-gif-5308454">
//             Pulp Fiction GIF
//           </a>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default NotFound;



import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">

        <h1>404</h1>
        <p>Oops! Looks like you're lost.</p>

        <video
          className="not-found-video"
          src="src/assets/pulp-fiction-confused.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

      </div>
    </div>
  );
}

export default NotFound;
