import React from "react";

function Featured() {
  return (
    <section className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="fw-bold mb-4">Featured Collections</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="p-4 border rounded bg-white shadow-sm">
              <h5>Trending Restaurants</h5>
              <p className="text-muted">See what’s popular right now.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded bg-white shadow-sm">
              <h5>Newly Opened</h5>
              <p className="text-muted">Explore the freshest spots in town.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded bg-white shadow-sm">
              <h5>Top Rated</h5>
              <p className="text-muted">Highly rated by our food lovers.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Featured;
