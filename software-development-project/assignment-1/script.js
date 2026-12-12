(async function loadSections() {
  const sectionNames = [
    "navbar",
    "hero",
    "about",
    "skills",
    "experience",
    "projects",
    "showcase",
    "contact",
    "footer",
  ];

  try {
    await Promise.all(
      sectionNames.map(async (name) => {
        const response = await fetch(`sections/${name}.html`);
        if (!response.ok) {
          throw new Error(
            `Could not load sections/${name}.html (${response.status})`,
          );
        }

        const html = await response.text();
        const mountPoint = document.querySelector(`[data-section="${name}"]`);

        if (mountPoint) {
          mountPoint.outerHTML = html;
        }
      }),
    );

    // Load the original portfolio script only after all sections are in the DOM.
    const appScript = document.createElement("script");
    appScript.src = "script.js";
    document.body.appendChild(appScript);
  } catch (error) {
    console.error("Portfolio section loading failed:", error);
    document.body.insertAdjacentHTML(
      "beforeend",
      '<p style="padding:16px;color:#b91c1c">Some portfolio sections could not be loaded. Please run the project with a local server and check the sections folder.</p>',
    );
  }
})();
