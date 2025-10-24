import React from "react";

function AppDownload() {
  return (
    <section className="py-5 text-center bg-danger text-white">
      <div className="container">
        <h2 className="fw-bold mb-3">Get the Zomato App</h2>
        <p className="mb-4">Download our app and discover great food around you!</p>
        <div>
          <button className="btn btn-light me-2">📱 App Store</button>
          <button className="btn btn-light">🤖 Google Play</button>
        </div>
      </div>
    </section>
  );
}

export default AppDownload;
