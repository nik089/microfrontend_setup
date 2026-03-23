import React, { Suspense, useEffect } from "react";

// React microfrontend
const ReactDash = React.lazy(() =>
  import("react_dashboard/Dashboard")
);

function App() {

  // Angular load
  useEffect(() => {
    // In a real production app, you might want to fetch the actual script names from a manifest
    // For local dev, Angular usually serves these main files
    const scripts = ["polyfills.js", "main.js"];
    
    scripts.forEach(src => {
      if (!document.querySelector(`script[src="http://localhost:4200/${src}"]`)) {
        const script = document.createElement("script");
        script.src = `http://localhost:4200/${src}`;
        script.type = "module";
        document.body.appendChild(script);
      }
    });
  }, []);

  // Vue load
  useEffect(() => {
    import("vue_dashboard/VueDash").then((mod) => {
      import("vue").then(({ createApp }) => {
        const app = createApp(mod.default);
        app.mount("#vue-root");
      });
    }).catch(err => console.error("Error loading Vue remote:", err));
  }, []);

  return (
    <div>
      <h1>Shell App</h1>

      {/* React */}
      <Suspense fallback="Loading React...">
        <ReactDash />
      </Suspense>

      {/* Vue */}
      <div id="vue-root"></div>

      {/* Angular */}
      <angular-blog></angular-blog>
    </div>
  );
}

export default App;