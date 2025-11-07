import React, { useState } from "react";
import axios from "axios";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "Shailendra Yadav",
    email: "shailendrakyadav1872002@gmail.com",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus("❌ All fields are required");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("❌ Invalid email address");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const response = await axios.post("https://vernanbackend.ezlab.in/api/contact-us/", formData, {
        headers: {
          "Content-Type": "application/json"
        }
      });
      if (response.status === 200 || response.status === 201) {
        setStatus("✅ Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("❌ Submission failed. Server responded with status " + response.status);
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left: Illustration block (Figma-style) */}
        <div className="hidden md:flex flex-col justify-center p-8 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
          <h3 className="text-3xl font-semibold mb-2">Get in touch</h3>
          <p className="mb-6 opacity-90">We’d love to hear from you. Send us a message and we'll respond shortly.</p>
          <div className="mt-auto">
            <p className="text-sm opacity-90">EZ Labs — Front-End Test</p>
          </div>
        </div>

        {/* Right: Form Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-600">Full name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="mt-1 w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Email address</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="mt-1 w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Phone</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="mt-1 w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="4"
                className="mt-1 w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl py-3 font-semibold hover:opacity-95 transition disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>

            {status && <p className="text-center text-sm mt-2">{status}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
