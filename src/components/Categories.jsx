import React from "react";

function Categories() {
  const categories = ["Order Online", "Dining Out", "Nightlife", "Desserts"];

  return (
    <section className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="fw-bold mb-4">Explore Options Near You</h2>
        <div className="row g-4">
          {categories.map((cat, index) => (
            <div key={index} className="col-md-3 col-sm-6">
              <div className="p-5 border rounded shadow-sm bg-white">
                <h5 className="fw-semibold">{cat}</h5>
                <p className="text-muted mb-0">Discover top-rated places</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
