import "./Company.css";

function Voyaah() {
  return (
    <div className="company-container">
      <a href="https://www.voyaah.com/" target="_"><h1>Voyaah</h1></a>
      <h4>Voyaah is a Luxury Hotel Aggregator and Trip Planner</h4>
      <p>
        I was incharge of connecting hotelbeds and tbo APIs using FastAPI framework. 
        Design the flow for data from our backend services to multiple frontend microservices.
        I created a Data Model for incoming API calls and integrated them with our aggregated hotel
        database, meanigful and efficient database connections and paralellism for updating availability across hotels.
      </p>
      <p>
        The backend was completely in Python, database - PostgreSQL, FastAPI, multiprocessing and event loops wherever applied.
        Maintained Swagger specs for frontend to build upon and used prefect for orchestration of daily batch jobs.
      </p>
    </div>
  );
}

export default Voyaah;