import React from "react";

function Hero() {
  return (
    <header className="d-flex align-items-center justify-content-center bg-danger text-white text-center" style={{ height: "90vh" }}>
      <div className="container">
        <h1 className="display-5 fw-bold mb-3">Discover the best food & drinks in your city</h1>
        <p className="lead mb-4">Find the best restaurants, cafés, and bars near you</p>
        <div className="row justify-content-center">
          <div className="col-md-3 mb-2">
            <input type="text" className="form-control" placeholder="📍 Location" />
          </div>
          <div className="col-md-4 mb-2">
            <input type="text" className="form-control" placeholder="🔍 Search for food or restaurants" />
          </div>
          <div className="col-md-2 mb-2">
            <button className="btn btn-light w-100 text-danger fw-bold">Search</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
