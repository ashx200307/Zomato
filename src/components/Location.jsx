import React from "react";

function Locations() {
  const cities = [
    "Delhi NCR", "Mumbai", "Bangalore", "Chennai",
    "Hyderabad", "Kolkata", "Pune", "Goa"
  ];

  return (
    <section className="py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Popular Locations</h2>
        <div className="row">
          {cities.map((city, index) => (
            <div key={index} className="col-md-3 col-sm-6 mb-3">
              <div className="border rounded p-3 bg-light">{city}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Locations;
