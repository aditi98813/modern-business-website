import logo from "../assets/logo.png";
function Contact() {
  return (
    <section id="contact" className="py-20 px-10">
      <div className="text-center mb-16">
        <p className="text-blue-600 font-semibold mb-3">GET IN TOUCH</p>

        <h2 className="text-5xl font-bold mb-6">
          Ready to Transform Your Business?
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto">
          Let's build scalable digital solutions that accelerate your business
          growth and improve operational efficiency.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Form */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-lg border">
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold mb-2">
                YOUR NAME
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                EMAIL ADDRESS
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-xl p-3"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold mb-2">
                MOBILE NUMBER
              </label>

              <input
                type="text"
                placeholder="+91 9876543210"
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                SOLUTION MODEL
              </label>

              <select className="w-full border rounded-xl p-3">
                <option>SaaS Development</option>
                <option>MERN Stack</option>
                <option>Flutter App</option>
                <option>Digital Marketing</option>
              </select>
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2">
              FINANCIAL SCOPE
            </label>

            <select className="w-full border rounded-xl p-3">
              <option>₹10k - ₹50k</option>
              <option>₹50k - ₹1L</option>
              <option>₹1L - ₹5L</option>
              <option>₹5L+</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">
              PROJECT PARAMETERS
            </label>

            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              className="w-full border rounded-xl p-3"
            ></textarea>
          </div>

          <button className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold">
            SEND MESSAGE ✈
          </button>
        </div>

        {/* Right Side */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-lg border">
            <h3 className="font-bold text-xl mb-4">Corporate Office</h3>

            <div className="flex flex-col items-start gap-2">
              <img
                src={logo}
                alt="WhiteMirror Solution"
                className="h-10 w-auto"
              />

              <p className="text-gray-600">WhiteMirror Solution Pvt. Ltd.</p>
            </div>

            <p className="text-gray-600">
              A2, 669, Scheme Number 136, Indore, Madhya Pradesh 452010
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border">
            <h3 className="font-bold text-xl mb-4">Contact Email</h3>

            <p className="text-gray-600">info@whitemirrorsolution.com</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border">
            <h3 className="font-bold text-xl mb-5">CONNECT WITH US</h3>

            <div className="grid grid-cols-2 gap-3">
              <button className="border rounded-xl py-3">Facebook</button>

              <button className="border rounded-xl py-3">Instagram</button>

              <button className="border rounded-xl py-3">WhatsApp</button>

              <button className="border rounded-xl py-3">LinkedIn</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
