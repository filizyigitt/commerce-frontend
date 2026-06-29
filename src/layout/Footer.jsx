import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#FAFAFA] pt-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6">
          <h2 className="text-xl font-bold text-[#252B42]">
            Bandage
          </h2>

          <div className="flex gap-4 text-[#23A6F0] text-lg">
            <FaFacebookF className="cursor-pointer" />
            <FaInstagram className="cursor-pointer" />
            <FaTwitter className="cursor-pointer" />
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-200 mb-10"></div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12">

          {/* COLUMN */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Company Info</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li>About Us</li>
              <li>Carrier</li>
              <li>We are hiring</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li>About Us</li>
              <li>Carrier</li>
              <li>We are hiring</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Features</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li>Business Marketing</li>
              <li>User Analytic</li>
              <li>Live Chat</li>
              <li>Unlimited Support</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li>IOS & Android</li>
              <li>Watch a Demo</li>
              <li>Customers</li>
              <li>API</li>
            </ul>
          </div>

          {/* SUBSCRIBE */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Get In Touch</h4>

            <div className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-3 py-2 border border-gray-200 text-sm outline-none"
              />

              <button className="bg-[#23A6F0] text-white px-4 text-sm">
                Subscribe
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-2">
              Lorem ipsum dolor Amit
            </p>
          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="bg-[#F3F3F3] py-4 text-center text-xs text-gray-500">
        Made With Love By Finland All Right Reserved
      </div>

    </footer>
  );
}