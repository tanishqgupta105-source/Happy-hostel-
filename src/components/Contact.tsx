import React, { useState } from 'react';
import { useHostel } from '../context/HostelContext';
import { Phone, MessageCircle, Instagram, MapPin, Clock, Send, Check, Sparkles } from 'lucide-react';

export const Contact: React.FC = () => {
  const { info, addInquiry } = useHostel();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    stayType: 'Whole Day AC Suite Stay (₹699)',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Record into Admin inquiries
    addInquiry({
      guestName: formData.name,
      phone: formData.phone,
      stayType: formData.stayType,
      checkInDate: new Date().toISOString().split('T')[0],
      guestsCount: '1',
      notes: formData.message || 'Submitted through website contact form',
      source: 'contact_form',
    });

    const whatsappMessage = `*New Booking Inquiry - ${info.name}*
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Stay Type:* ${formData.stayType}
*Notes:* ${formData.message || 'None'}`;

    const waUrl = `https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Direct Communication</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight">
            Connect with <span className="font-serif italic text-[#280826]">{info.name}</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Reach out via Call, WhatsApp, or Instagram. We are always ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Phone Card */}
            <a
              href={`tel:${info.phone}`}
              className="p-6 rounded-3xl bg-[#FAF7F2] border border-stone-200 hover:border-[#D4AF37] hover:shadow-soft transition-all duration-200 flex items-start gap-4 group block"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#280826] text-[#F6E7B8] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#A88420] uppercase tracking-wider">Direct Phone Support</p>
                <h4 className="text-lg font-bold text-stone-900 mt-0.5 group-hover:text-[#280826]">
                  {info.phoneDisplay}
                </h4>
                <p className="text-xs text-stone-500 mt-1">Available 24/7 for booking inquiries</p>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I would like to inquire about room availability.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-[#FAF7F2] border border-stone-200 hover:border-[#25D366] hover:shadow-soft transition-all duration-200 flex items-start gap-4 group block"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Instant WhatsApp Chat</p>
                <h4 className="text-lg font-bold text-stone-900 mt-0.5 group-hover:text-emerald-700">
                  {info.whatsappDisplay}
                </h4>
                <p className="text-xs text-stone-500 mt-1">Quick responses & instant confirmation</p>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href={info.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-[#FAF7F2] border border-stone-200 hover:border-[#E1306C] hover:shadow-soft transition-all duration-200 flex items-start gap-4 group block"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#DD2A7B] uppercase tracking-wider">Official Instagram</p>
                <h4 className="text-lg font-bold text-stone-900 mt-0.5 group-hover:text-[#DD2A7B]">
                  {info.instagramHandle}
                </h4>
                <p className="text-xs text-stone-500 mt-1">Visit Instagram Profile & Videos</p>
              </div>
            </a>

            {/* Address & Hours Summary */}
            <div className="p-6 rounded-3xl bg-[#280826] text-white border border-[#D4AF37]/30 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                  {info.address.fullAddress}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10 text-xs text-stone-300">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>Front Desk: <strong>Open 24 Hours Daily</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#D4AF37]/30 shadow-card">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#A88420] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Quick Inquiry Form</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Send a Message to Reception
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Fill in your details below to directly dispatch your stay request to our front desk.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-white border border-emerald-300 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-stone-900">
                  Inquiry Dispatched!
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                  Your inquiry has been formatted and opened in WhatsApp, and logged into our management system. Our reception team will assist you promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-5 py-2 rounded-xl bg-[#280826] text-white text-xs font-semibold hover:bg-[#380C35] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Verma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Select Stay Interest
                  </label>
                  <select
                    value={formData.stayType}
                    onChange={(e) => setFormData({ ...formData, stayType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                  >
                    <option value="Whole Day AC Suite Stay (₹699)">Whole Day AC Suite Stay (₹699/-)</option>
                    <option value="4 Hours Day Rest Slot (₹499)">4 Hours Day Rest Slot (₹499/-)</option>
                    <option value="1 Hour Quick Rest (₹399)">1 Hour Quick Rest Slot (₹399/-)</option>
                    <option value="Monthly Student / PG Stay">Monthly Student / PG Stay</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Your Message / Dates (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us your check-in date or any special requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-sm tracking-wide bg-[#280826] hover:bg-[#380C35] text-[#F6E7B8] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
