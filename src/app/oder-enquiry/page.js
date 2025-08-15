"use client";
import { useState } from "react";

export default function OrderEnquiry() {
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    email: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="px-6 md:px-20 flex flex-1 justify-center py-8 bg-[#fafbfc] min-h-screen">
      <div className="layout-content-container flex flex-col max-w-xl w-full flex-1 p-0 md:p-0 bg-transparent rounded-none shadow-none">
        <div className="flex flex-wrap justify-between gap-3 mb-2">
          <p className="text-[#181111] tracking-tight text-[30px] font-bold leading-tight min-w-72">
            Order Enquiry
          </p>
        </div>
        <p className="text-[#555] text-base font-normal leading-normal pb-3 pt-1">
          Fill out the form below to enquire about your custom gift order. Our team will reach out via WhatsApp to assist you further.
        </p>
        {submitted ? (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 my-6 text-center font-semibold">
            Thank you! We have received your inquiry and will contact you soon.
          </div>
        ) : (
          <form
            onSubmit={e => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-end gap-4">
              <label className="flex flex-col min-w-40 flex-1">
                <span className="text-[#181111] text-base font-semibold pb-2">Your Name</span>
                <input
                  placeholder="Enter your name"
                  className="flex w-full min-w-0 flex-1 rounded-xl text-[#181111] border border-[#e7d7c9] bg-[#f9f6f2] focus:outline-none focus:ring-2 focus:ring-[#c7a07b] h-12 placeholder:text-[#b89b8a] p-3 text-base font-normal"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  required
                />
              </label>
            </div>
            <div className="flex flex-wrap items-end gap-4">
              <label className="flex flex-col min-w-40 flex-1">
                <span className="text-[#181111] text-base font-semibold pb-2">WhatsApp Number</span>
                <input
                  placeholder="Enter your WhatsApp number"
                  className="flex w-full min-w-0 flex-1 rounded-xl text-[#181111] border border-[#e7d7c9] bg-[#f9f6f2] focus:outline-none focus:ring-2 focus:ring-[#c7a07b] h-12 placeholder:text-[#b89b8a] p-3 text-base font-normal"
                  value={form.whatsapp}
                  onChange={e => setForm(f => ({ ...f, whatsapp: e.target.value }))}
                  required
                />
              </label>
            </div>
            <div className="flex flex-wrap items-end gap-4">
              <label className="flex flex-col min-w-40 flex-1">
                <span className="text-[#181111] text-base font-semibold pb-2">Email (Optional)</span>
                <input
                  placeholder="Enter your email"
                  className="flex w-full min-w-0 flex-1 rounded-xl text-[#181111] border border-[#e7d7c9] bg-[#f9f6f2] focus:outline-none focus:ring-2 focus:ring-[#c7a07b] h-12 placeholder:text-[#b89b8a] p-3 text-base font-normal"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  type="email"
                />
              </label>
            </div>
            <div className="flex flex-wrap items-end gap-4">
              <label className="flex flex-col min-w-40 flex-1">
                <span className="text-[#181111] text-base font-semibold pb-2">Order Details</span>
                <textarea
                  placeholder="Describe the gift, customization, quantity, delivery date, etc."
                  className="flex w-full min-w-0 flex-1 rounded-xl text-[#181111] border border-[#e7d7c9] bg-[#f9f6f2] focus:outline-none focus:ring-2 focus:ring-[#c7a07b] min-h-32 placeholder:text-[#b89b8a] p-3 text-base font-normal"
                  value={form.details}
                  onChange={e => setForm(f => ({ ...f, details: e.target.value }))}
                  required
                />
              </label>
            </div>
            <div className="flex justify-start">
              <button
                type="submit"
                className="flex min-w-[120px] items-center justify-center rounded-xl h-12 px-6 bg-[#7a3b1e] hover:bg-[#a05a2c] text-white text-base font-bold transition"
              >
                <span className="truncate">Submit Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
