import React from "react";
import { Link } from "react-router-dom";

const FooterT = () => {
  return (
    <footer className="bg-gray-50 text-gray-700 py-12 px-6 md:px-16 lg:px-24 border-t">
      {/* Responsive Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-7">
        
        {/* Column 1 - Contact Info */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Royal Publications</h2>
          <p className="text-sm font-medium">Nikhil Gupta</p>
          <p className="text-sm mt-1">+91-9999888671</p>
          <p className="text-sm mt-1">C-11, 169, Sector-3</p>
          <p className="text-sm mt-1">Rohini, Delhi, India</p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
  <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Links</h2>
  <ul className="space-y-2 text-sm">
    <li>
      <Link to="/payment" className="hover:text-gray-900 transition">
        Submission Payment
      </Link>
    </li>
    <li>
      <Link to="/journals-detail" className="hover:text-gray-900 transition">
        Journals Detail
      </Link>
    </li>
    <li>
      <Link to="/terms-and-conditions" className="hover:text-gray-900 transition">
        Terms and Conditions
      </Link>
    </li>
    <li>
      <Link to="/privacy-policy" className="hover:text-gray-900 transition">
        Privacy Policy
      </Link>
    </li>
    <li>
      <Link to="/open-access-policy" className="hover:text-gray-900 transition">
        Open Access Policy
      </Link>
    </li>
    <li>
      <Link to="/refund-policy" className="hover:text-gray-900 transition">
        Refund Policy
      </Link>
    </li>
  </ul>
</div>

        {/* Column 3 - Tags */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {[
              "Peer-reviewed journals",
              "International journals",
              "Indexed journals",
              "Refereed journals",
              "Open access Journals",
              "Journal publisher",
              "Academic Journals",
              "Publish research articles",
            ].map((tag, index) => (
              <span
                key={index}
                className="text-sm border border-gray-300 px-3 py-1 rounded-md hover:bg-gray-100 transition"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div className="mt-12 border-t border-gray-200"></div>

      {/* Bottom small footer text */}
      <div className="mt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Atlos Publication. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterT;
