import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function NewsletterFooter() {
  return (
    <div className="relative bg-slate-800 text-white py-16 px-6 overflow-hidden">

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(#ffffff22_1px,transparent_1px),linear-gradient(90deg,#ffffff22_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-center text-lg md:text-xl font-semibold mb-8">
          Sign up to be sent a copy of Dartford Living to your inbox every month
        </h2>

        {/* Email Input */}
        <div className="flex flex-col sm:flex-row items-center bg-white rounded-lg overflow-hidden max-w-2xl mx-auto">

          <div className="flex items-center w-full px-4">
            <span className="text-gray-400 mr-2 text-2xl"><MdEmail/></span>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full py-3 outline-none text-gray-700"
            />
          </div>

          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 w-full sm:w-auto">
            Subscribe
          </button>

        </div>

        {/* Subscribers Text */}
        <p className="text-center text-gray-300 text-sm mt-4">
          Join 7,000+ subscribers. Unsubscribe anytime.
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 mt-6">

          <div className="bg-white text-black p-3 rounded-full cursor-pointer hover:scale-110 transition">
            <FaFacebookF size={14} />
          </div>

          <div className="bg-white text-black p-3 rounded-full cursor-pointer hover:scale-110 transition">
            <FaInstagram size={14} />
          </div>

          <div className="bg-white text-black p-3 rounded-full cursor-pointer hover:scale-110 transition">
            <FaXTwitter size={14} />
          </div>

          <div className="bg-white text-black p-3 rounded-full cursor-pointer hover:scale-110 transition">
            <FaLinkedinIn size={14} />
          </div>

          <div className="bg-white text-black p-3 rounded-full cursor-pointer hover:scale-110 transition">
            <FaPinterestP size={14} />
          </div>

        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-16 text-sm text-gray-300">

          {/* About Text */}
          <div>
            <p>
              We are all volunteers who produce the magazine around our full time jobs.
              Serving the Dartford community since 2010 with local news, events,
              and business connections.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-semibold text-white mb-3">Contact us</h4>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">FAQs</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-semibold text-white mb-3">News</h4>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Read Magazine</li>
              <li className="hover:text-white cursor-pointer">Business Directory</li>
              <li className="hover:text-white cursor-pointer">Networking Events</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-semibold text-white mb-3">About us</h4>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Advertise</li>
              <li className="hover:text-white cursor-pointer">Newsletter</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}