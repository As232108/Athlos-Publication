import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 mt-15 py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">Terms and Conditions</h1>

      <section className="mb-6">
        <p className="mb-4">
          The terms <strong>"We", "Us", "Our", or "Company"</strong> individually and collectively refer to <strong>Royal Publications</strong>, and the terms <strong>"Visitor" or "User"</strong> refer to the users of this website.
        </p>
        <p>
          This page states the Terms and Conditions under which you (Visitor) may visit this website ("Website"). Please read this page carefully. If you do not accept the Terms and Conditions stated here, we request you to exit this site. Royal Publications, its business divisions, subsidiaries, associate companies, or investment companies (in India or abroad) reserve the right to revise these Terms and Conditions at any time. You should visit this page periodically to review the Terms, as they are binding on all users of this Website.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Use of Content</h2>
        <p className="mb-4">
          All logos, brands, marks, headings, labels, names, signatures, numerals, shapes or any combinations thereof appearing on this site, unless otherwise noted, are properties owned or licensed by Royal Publications or its associated entities. Use of these materials, except as permitted in these Terms or with written permission, is strictly prohibited.
        </p>
        <p>
          You may not sell, modify, reproduce, display, publicly perform, distribute, or otherwise use the content of this Website for any public or commercial purposes without written permission from the respective organization or entity.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Acceptable Website Use</h2>

        <h3 className="text-xl font-semibold mb-2">A) Security Rules</h3>
        <p className="mb-2">
          Visitors are prohibited from violating or attempting to violate the Website’s security, including but not limited to:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>Accessing data not intended for the user or logging into unauthorized accounts.</li>
          <li>Attempting to probe or test the vulnerability of the system without authorization.</li>
          <li>Interfering with service to any user, host, or network including viruses, flooding, mail bombing, or crashing.</li>
          <li>Sending unsolicited electronic mail including ads or promotions.</li>
        </ul>
        <p className="mb-4">
          Violations may result in civil or criminal liability. Royal Publications and its entities will investigate and may involve law enforcement.
        </p>

        <h3 className="text-xl font-semibold mb-2">B) General Rules</h3>
        <p>
          Users may not use the Website to transmit or store material that:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>Violates any applicable law or regulation.</li>
          <li>Infringes on intellectual property or personal rights.</li>
          <li>Is defamatory, obscene, threatening, abusive, or hateful.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Indemnity</h2>
        <p>
          Users agree to indemnify and hold harmless Royal Publications, its officers, directors, employees, and agents against any claims or liabilities arising from use of this website or breach of these Terms.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Liability</h2>
        <p className="mb-4">
          The User agrees that Royal Publications, its group companies, officers, and employees are not liable for any damages resulting from the use of or inability to use the services provided. This includes direct, indirect, incidental, special, consequential, or exemplary damages, even if Royal Publications has been advised of such damages.
        </p>
        <p>
          The User also agrees that Royal Publications is not liable for any service interruptions, or actions of third parties. Total liability shall not exceed the amount paid by the User, if any, for the services related to the claim.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Disclaimer of Consequential Damages</h2>
        <p>
          In no event shall Royal Publications or its affiliates be liable for any damages (including incidental or consequential damages, lost profits, or loss of data) arising from the use or inability to use the Website or its content, even if advised of the possibility of such damages.
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;
