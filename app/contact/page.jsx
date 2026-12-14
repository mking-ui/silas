"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "enochmicah3@gmail.com",
          subject: `New Contact Form Submission: ${formData.subject}`,
          html: `
            <h2 style="color: #fdfdfd;">New Message from ${formData.name}</h2>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Subject:</strong> ${formData.subject}</p>
            <hr />
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${formData.message}</p>
          `,
        }),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Error sending message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      
      label: "Email",
      value: "enochmicah3@gmail.com",
      href: "mailto:enochmicah3@gmail.com",
    },
    {
   
      label: "Phone",
      value: "+234 907 6761 102",
      href: "tel:+2349076761102",
    },
    {
     
      label: "Location",
      value: "Karji Kaduna, Nigeria",
      href: "#",
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: assets.facebook_icon, url: "" },
    { name: "Twitter", icon: assets.twitter_icon, url: "#" },
    { name: "Instagram", icon: assets.instagram_icon, url: "#" },
    { name: "Arrow", icon: assets.arrow_icon, url: "#" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black-900 to-cyan-900/90 text-white">
      

      <div className=" bg-white/8  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-20">
        {/* Header */}
         <Link
                        href="/"
                      className="absolute top-2 right-2 md:top-4 md:right-4 text-white text-3xl md:text-4xl hover:text-cyan-400 transition-colors z-20 bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
                    >
                      ✕
                    </Link>
        <div className="   transition-colors text-center mb-10  ">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-cyan-400">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-200">
            Have a question or want to work together? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 mb-16">
          {/* Contact Information */}
         

          {/* Contact Form */}
          <div className=" order-1 order-lg-3 lg:col-span-2">
            <div className="  p-8 md:p-10 ">
              <h2 className="text-2xl font-bold mb-8 text-white">
                Send Me a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-cyan-400 focus:bg-white/15 transition-all text-white placeholder-gray-400"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-cyan-400 focus:bg-white/15 transition-all text-white placeholder-gray-400"
                      placeholder="micah@gmail.com"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-cyan-400 focus:bg-white/15 transition-all text-white placeholder-gray-400"
                    placeholder="What is this about?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-cyan-400 focus:bg-white/15 transition-all text-white placeholder-gray-400 resize-none"
                    placeholder="Tell me more about your project..."
                  />
                </div>

                {/* Status Message */}
                {status && (
                  <div
                    className={`p-4 rounded-lg ${
                      status.type === "success"
                        ? "bg-emerald-500/20 border border-emerald-500/50 text-emerald-200"
                        : "bg-red-500/20 border border-red-500/50 text-red-200"
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-90"
                >
                  {isLoading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className=" p-8 md:p-10  text-center">
          <h3 className="text-2xl font-bold mb-4">Response Time</h3>
          <p className="text-gray-300 text-lg">
            I typically respond to messages within <span className="text-cyan-400 font-semibold">24-48 hours</span>. 
            For urgent matters, please call or email directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
