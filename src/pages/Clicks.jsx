
// import { useState, useEffect } from "react";
// import "./Clicks.css";

// function Clicks() {
//   const images = Object.values(
//     import.meta.glob(
//       "../assets/clicks/*.{png,jpg,jpeg,webp}",
//       {
//         eager: true,
//         import: "default"
//       }
//     )
//   );

//   const [selectedImage, setSelectedImage] = useState(null);

//   // Close modal using Escape key
//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         setSelectedImage(null);
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, []);

//   return (
//     <div className="clicks">
//       <h1>Amateur Photography (7th nature)</h1>
//       <p>Here are some of my clicks</p>

//       <div className="photo-grid">
//         {images.map((image, index) => (
//           <div className="photo-card" key={image}>
//             <img
//               src={image}
//               alt={`Nature photograph ${index + 1}`}
//               onClick={() => setSelectedImage(image)}
//             />
//             <p>My photograph #{index + 1}</p>
//           </div>
//         ))}
//       </div>

//       {/* Image Modal */}
//       {selectedImage && (
//         <div
//           className="image-modal"
//           onClick={() => setSelectedImage(null)}
//         >
//           <button
//             className="modal-close"
//             onClick={() => setSelectedImage(null)}
//             aria-label="Close image"
//           >
//             &times;
//           </button>

//           <img
//             src={selectedImage}
//             alt="Full size photograph"
//             className="modal-image"
//             onClick={(event) => event.stopPropagation()}
//           />
//         </div>
//       )}
//     </div>
//   );
// }

// export default Clicks;



import { useState, useEffect } from "react";
import "./Clicks.css";

function Clicks() {

  // const images = Object.values(
  //   import.meta.glob(
  //     "../assets/clicks/*.{png,jpg,jpeg,webp}",
  //     {
  //       eager: true,
  //       import: "default"
  //     }
  //   )
  // );

    const images = Object.entries(
    import.meta.glob(
      "../assets/clicks/*.{png,jpg,jpeg,webp}",
      {
        eager: true,
        import: "default"
      }
    )
  )
  .sort((a, b) => {
    const numA = parseInt(a[0].match(/\/(\d+)\./)[1]);
    const numB = parseInt(b[0].match(/\/(\d+)\./)[1]);

    return numA - numB;
  })
  .map(([path, image]) => image);

  // Add your custom captions here, in image order
  const captions = [
    "Love shadows, especially helmet ones",
    "Helmet #1",
    "Third Love.",
    "Fascinated by arachnids (Macro Phase #1)",
    "Nature's hidden poetry (Macro Phase #2)",
    "Don't let it touch you IYKYK (Macro Phase #3)",
    "Telangana #1",
    "Telangana #2",
    "Telangana #3",
    "Absolute Hakuna Matata",
    "Chaotic Calmness",
    "Absolute Windows XP flashback",
    "I'm loyal to these pair",
    "Beauty in the little things",
    "Life.",
    "Chasing golden hour #1",
    "Chasing golden hour #2",
    "Chasing golden hour #3",
    "Chasing golden hour #4",
    "Cheap try at midnight sky",
    "Chasing golden hour #5",
    "Want.",
    "A frame full of memories (Warmest Dec 31st)",
    "Wild goose chase",
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="clicks">
      <h1>Amateur Photography (my 7th nature)</h1>
      <p>Hope they take you on my journey, don't forget to click on them!</p>

      <div className="photo-grid">
        {images.map((image, index) => (
          <div className="photo-card" key={image}>
            <img
              src={image}
              alt={captions[index] || `Nature photograph ${index + 1}`}
              onClick={() => setSelectedImage(image)}
            />

            <p>
              {captions[index] || "Untitled"}
            </p>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            &times;
          </button>

          <img
            src={selectedImage}
            alt="Full size photograph"
            className="modal-image"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default Clicks;
