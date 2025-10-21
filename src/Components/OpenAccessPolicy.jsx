import React from "react";

const OpenAccessPolicy = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 mt-15">
      <h1 className="text-3xl font-bold mb-6 text-center">Open Access Policy</h1>

      <section className="mb-6">
        <p>
          At <strong>Royal Publications</strong>, we are committed to the principles of Open Access. All articles published in our journals are freely accessible to readers worldwide, ensuring that research is available to anyone without subscription or paywall barriers.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">What Open Access Means</h2>
        <p>
          Open Access allows anyone to read, download, copy, distribute, print, search, or link to the full texts of articles published in our journals. This maximizes visibility, encourages collaboration, and accelerates the dissemination of scientific knowledge.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Author Rights</h2>
        <p>
          Authors retain copyright of their work while granting the journal a license to publish the article. Published articles are made available under a <strong>Creative Commons license (CC BY)</strong>, allowing sharing and reuse with proper attribution.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Accessibility and Archiving</h2>
        <p>
          All Open Access articles are permanently archived in recognized repositories, ensuring long-term accessibility. Readers and researchers can freely access content online without any registration or payment requirements.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Benefits of Open Access</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Increased visibility and citation potential for authors</li>
          <li>Wider dissemination of research to global audiences</li>
          <li>Support for collaboration and knowledge sharing across disciplines</li>
          <li>Compliance with funder and institutional Open Access mandates</li>
        </ul>
        <p className="mt-4">
          By publishing with <strong>Royal Publications</strong>, authors ensure their work is widely accessible, contributing to the advancement of science and knowledge worldwide.
        </p>
      </section>
    </div>
  );
};

export default OpenAccessPolicy;
