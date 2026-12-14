"use client";

import Link from "next/link";
import { useState } from "react";

const categoryOptions = [
  { value: "web", label: "Web Work" },
  { value: "design", label: "Designs" },
  { value: "typing", label: "Typing Work" },
];

const initialForm = {
  title: "",
  category: "web",
  purpose: "",
  result: "",
  liveLink: "",
  date: "",
  image: null,
};

export default function UploadPortfolioPage() {
  const [form, setForm] = useState(initialForm);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setForm((prev) => ({ ...prev, image: file || null }));

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("category", form.category);
      fd.append("purpose", form.purpose);
      fd.append("result", form.result);
      fd.append("liveLink", form.liveLink || "");
      fd.append("date", form.date || new Date().toISOString().slice(0, 10));

      if (form.image) {
        fd.append("image", form.image);
      }

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setMessage({ type: "success", text: data.message || "Uploaded successfully." });
      setForm(initialForm);
      setImagePreview("");
    } catch (error) {
      setMessage({ type: "error", text: error.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-900 to-cyan-900/90 px-4 py-12 text-white sm:px-6 lg:px-8">
         <Link
                href="/"
                className="absolute top-4 right-4 md:top-4 md:right-4 text-white text-3xl md:text-4xl hover:text-cyan-400 transition-colors z-20 bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
              >
                ✕
              </Link>
      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(34,211,238,0.12)] backdrop-blur-lg md:p-10">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
            Portfolio Upload
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">Upload My Work</h1>
          <p className="mt-3 text-slate-300">
            Add your web designs, typing projects, or creative works and upload the image to Cloudinary.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Project Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Business Website"
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Purpose of the Work</label>
            <textarea
              name="purpose"
              value={form.purpose}
              onChange={handleChange}
              rows={4}
              placeholder="Describe the purpose of the project"
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Result / Outcome</label>
            <textarea
              name="result"
              value={form.result}
              onChange={handleChange}
              rows={4}
              placeholder="State the outcome or result of the work"
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              required
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Website Link (optional)</label>
              <input
                type="url"
                name="liveLink"
                value={form.liveLink}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Completion Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Upload Design Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full rounded-xl border border-dashed border-cyan-400/40 bg-slate-900/60 px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              required
            />

            {imagePreview && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50">
                <img src={imagePreview} alt="Preview" className="h-64 w-full object-cover" />
              </div>
            )}
          </div>

          {message.text && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                message.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-red-500/40 bg-red-500/10 text-red-200"
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Uploading..." : "Upload Project"}
          </button>
        </form>
      </div>
    </div>
  );
}
