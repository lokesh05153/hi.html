import React, { useEffect } from "react";
import "./App.css";

function App() {

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static-bundles.visme.co/forms/vismeforms-embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="container">
      <div
        className="visme_d"
        data-title="Webinar Registration Form"
        data-url="x9m86gyq-webinar-registration-form?fullPage=true"
        data-domain="forms"
        data-full-page="true"
        data-min-height="100vh"
        data-form-id="161717"
      ></div>
    </div>
  );
}

export default App;