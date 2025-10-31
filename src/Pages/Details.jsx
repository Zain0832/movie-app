// import React from "react";
// import "../Styles/details.css";

// export default function Details({ onBack }) {
//   const movie = {
//     title: "Interstellar",
//     year: "2014",
//     genre: "Adventure, Drama, Sci-Fi",
//     rating: "8.6/10",
//     poster: "https://m.media-amazon.com/images/I/81kqz+BSqzL._AC_SY679_.jpg",
//     description:
//       "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
//   };

//   const recommendations = [
//     {
//       id: 1,
//       title: "Inception",
//       poster: "https://m.media-amazon.com/images/I/91LbcozB5FL._AC_SY679_.jpg",
//     },
//     {
//       id: 2,
//       title: "The Martian",
//       poster: "https://m.media-amazon.com/images/I/71y8oB0nI0L._AC_SY679_.jpg",
//     },
//     {
//       id: 3,
//       title: "Gravity",
//       poster: "https://m.media-amazon.com/images/I/71lfQ7DgKXL._AC_SY679_.jpg",
//     },
//   ];

//   return (
//     <div className="details-container">
//       <button className="back-btn" onClick={onBack}>
//         ⬅ Back
//       </button>

//       <div className="movie-details">
//         <img className="poster" src={movie.poster} alt={movie.title} />
//         <div className="info">
//           <h1>{movie.title}</h1>
//           <p className="meta">
//             {movie.year} • {movie.genre} • ⭐ {movie.rating}
//           </p>
//           <p className="desc">{movie.description}</p>
//         </div>
//       </div>

//       <h2 className="rec-title">You may also like</h2>

//       <div className="rec-grid">
//         {recommendations.map((rec) => (
//           <div key={rec.id} className="rec-card">
//             <img src={rec.poster} alt={rec.title} />
//             <h3>{rec.title}</h3>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import "../Styles/details.css";

// export default function Details() {
//   const { id } = useParams();
//   const [movie, setMovie] = useState(null);
//   const [error, setError] = useState("");

//   const API_KEY = "206aea20"; // replace with real one

//   useEffect(() => {
//     const fetchDetails = async () => {
//       try {
//         const res = await fetch(
//           `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
//         );
//         const data = await res.json();
//         if (data.Response === "True") {
//           setMovie(data);
//         } else {
//           setError(data.Error);
//         }
//       } catch {
//         setError("Failed to load movie details.");
//       }
//     };
//     fetchDetails();
//   }, [id]);

//   if (error) return <p className="error">{error}</p>;
//   if (!movie) return <p className="loading">Loading...</p>;

//   return (
//     <div className="details">
//       <div className="details-card">
//         <img src={movie.Poster} alt={movie.Title} className="poster" />
//         <div className="info">
//           <h2>{movie.Title}</h2>
//           <p>
//             <strong>Year:</strong> {movie.Year}
//           </p>
//           <p>
//             <strong>Genre:</strong> {movie.Genre}
//           </p>
//           <p>
//             <strong>Runtime:</strong> {movie.Runtime}
//           </p>
//           <p>
//             <strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}
//           </p>
//           <p>
//             <strong>Actors:</strong> {movie.Actors}
//           </p>
//           <p className="plot">{movie.Plot}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../Styles/details.css";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "206aea20"; 


  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
          fetchRecommendations(data.Title.split(" ")[0]); // get first keyword from title
        } else {
          setError(data.Error || "Movie not found");
        }
      } catch (err) {
        setError("Something went wrong. Please try again later.");
      }
    };

    fetchMovie();
  }, [id]);

 
  const fetchRecommendations = async (keyword) => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${keyword}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setRecommendations(data.Search.filter((m) => m.imdbID !== id));
      } else {
        setRecommendations([]);
      }
    } catch (err) {
      console.log("Recommendation fetch failed");
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!movie) return <p>Loading...</p>;

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <div className="details">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
        />
        <div className="details-info">
          <h2>{movie.Title}</h2>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
        </div>
      </div>

      <h3 className="recommend-title">Recommended Movies</h3>
      <div className="recommend-list">
        {recommendations.length > 0 ? (
          recommendations.map((rec) => (
            <div
              key={rec.imdbID}
              className="recommend-card"
              onClick={() => navigate(`/movie/${rec.imdbID}`)}
            >
              <img
                src={
                  rec.Poster !== "N/A"
                    ? rec.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={rec.Title}
              />
              <p>{rec.Title}</p>
            </div>
          ))
        ) : (
          <p>No recommendations found</p>
        )}
      </div>
    </div>
  );
}
