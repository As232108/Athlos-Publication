import React from "react";

const RefundCancellationPolicy = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 mt-15">
      <h1 className="text-3xl font-bold mb-6 text-center">Refund & Cancellation Policy</h1>

      <section className="mb-6">
        <p>
          At <strong>Royal Publications</strong>, maintaining high publication standards and author satisfaction is our priority. Authors may request to withdraw their articles before they are published on the journal website, and we are happy to process a full refund in such cases.
        </p>
        <p className="mt-2">
          We encourage all authors to carefully review their submission before publishing. This ensures that your article meets all requirements and avoids delays or complications.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Withdrawal Before Publication</h2>
        <p className="mb-2">
          Authors may request to withdraw their article at any time before it is published on the journal website. Withdrawal requests must be sent via email, including the article title, reference number, and corresponding author details. Email must be from the same email that was used to submit the paper.
        </p>
        <p>
          Refunds for pre-publication withdrawals will be processed within <strong>7–14 working days</strong> to the original payment method.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Withdrawal After Publication</h2>
        <p className="mb-2">
          Authors may withdraw their article even after it has been published. However, no refunds will be issued once the article appears on the journal website.
        </p>
        <p>
          Post-publication withdrawals are handled administratively, but the article will remain part of the journal record.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Refund Policy</h2>
        <p className="mb-2">
          Refunds are only applicable for articles withdrawn before publication. Once an article is published, refunds are not provided. Refunds, if approved, will be issued to the original payment method used for submission within <strong>7–14 days</strong>.
        </p>
        <p>
          Authors are encouraged to retain confirmation emails and receipts for reference during the withdrawal and refund process.
        </p>
      </section>

      <section>
        <p>
          We value your trust in <strong>Royal Publications</strong> and are committed to managing withdrawals and refunds with fairness and transparency.
        </p>
      </section>
    </div>
  );
};

export default RefundCancellationPolicy;
