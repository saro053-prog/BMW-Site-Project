import React, { useState, useEffect } from 'react';
import { useLiveDealers } from '../../hooks/useLiveCatalogData';
import { MapPin, Phone, Mail, Clock, Compass, Send, X, CheckCircle2, ExternalLink } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function DealerLocator({ onBookAtelier }) {
  const liveDealers = useLiveDealers();
  const [selectedDealerId, setSelectedDealerId] = useState(null);

  const selectedDealer =
    liveDealers.find((d) => d.id === selectedDealerId) || liveDealers[0];

  const [msgModalOpen, setMsgModalOpen] = useState(false);
  const [msgForm, setMsgForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    subject: '',
    message: '',
  });
  const [msgSending, setMsgSending] = useState(false);
  const [msgError, setMsgError] = useState('');
  const [msgSuccessCode, setMsgSuccessCode] = useState('');

  useEffect(() => {
    if (msgModalOpen) {
      document.body.classList.add('modal-open');
      if (window.__lenis) window.__lenis.stop();
    } else {
      document.body.classList.remove('modal-open');
      if (window.__lenis) window.__lenis.start();
    }
    return () => {
      document.body.classList.remove('modal-open');
      if (window.__lenis) window.__lenis.start();
    };
  }, [msgModalOpen]);

  const handleSelectDealer = (dealer) => {
    sound.playClick();
    setSelectedDealerId(dealer.id);
  };

  const handleOpenMessageModal = () => {
    sound.playClick();
    setMsgError('');
    setMsgSuccessCode('');
    setMsgForm({
      customer_name: '',
      customer_email: '',
      customer_phone: '',
      subject: `VIP Concierge Inquiry — ${selectedDealer.city}`,
      message: '',
    });
    setMsgModalOpen(true);
  };

  const handleSendInquiry = async (e) => {
    e.preventDefault();
    sound.playClick();
    if (!msgForm.customer_name.trim() || !msgForm.customer_email.trim() || !msgForm.message.trim()) {
      setMsgError('Please fill in your name, email address, and message.');
      return;
    }
    setMsgSending(true);
    setMsgError('');
    try {
      const res = await fetch('/api/dealer-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dealership_id: selectedDealer.id,
          dealership_name: selectedDealer.name,
          dealership_city: selectedDealer.city,
          dealership_email: selectedDealer.email,
          customer_name: msgForm.customer_name.trim(),
          customer_email: msgForm.customer_email.trim(),
          customer_phone: msgForm.customer_phone.trim(),
          subject: msgForm.subject.trim(),
          message: msgForm.message.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        setMsgSuccessCode(data.inquiry?.inquiry_code || 'BMW-MSG-SENT');
      } else {
        setMsgError(data.error || 'Failed to send message. Please try again.');
      }
    } catch {
      setMsgError('Network error connecting to BMW Concierge server.');
    } finally {
      setMsgSending(false);
    }
  };

  if (!selectedDealer) return null;

  return (
    <section id="dealers" className="relative w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel-subtle text-[11px] font-mono text-sky-400 uppercase tracking-widest mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>GLOBAL NETWORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white uppercase">
            BMW EXPERIENCE <span className="font-semibold text-metallic">ATELIERS</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-zinc-400 font-light">
            Step inside our flagship experience centers worldwide for bespoke VIP consultations,
            factory deliveries, and closed-circuit test track sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {liveDealers.map((dealer) => (
              <div
                key={dealer.id}
                onClick={() => handleSelectDealer(dealer)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedDealer.id === dealer.id
                    ? 'border-sky-400/50 bg-sky-500/10 shadow-[0_0_20px_rgba(56,189,248,0.15)]'
                    : 'glass-panel border-white/10 hover:border-white/25 bg-zinc-950/60'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest block">
                      {dealer.city}
                    </span>
                    <h4 className="text-base font-medium text-white mt-0.5">{dealer.name}</h4>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                    {dealer.type}
                  </span>
                </div>

                <div className="mt-4 flex items-center space-x-4 text-xs text-zinc-400">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="truncate">{dealer.address}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 glass-panel rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
            <div className="relative h-64 sm:h-72 overflow-hidden bg-black">
              <img
                key={selectedDealer.id + selectedDealer.image}
                src={selectedDealer.image}
                alt={selectedDealer.name}
                loading="eager"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/dealers/madurai_atelier.jpg';
                }}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-sky-400/30 text-[10px] font-mono tracking-widest text-sky-400 uppercase">
                FLAGSHIP ATELIER ARCHITECTURE
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block">
                    FEATURED DESTINATION
                  </span>
                  <h3 className="text-2xl font-light text-white mt-1">{selectedDealer.name}</h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">ADDRESS</span>
                    <span className="text-zinc-200">{selectedDealer.address}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">OPERATING HOURS</span>
                    <span className="text-zinc-200">{selectedDealer.hours}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">TELEPHONE</span>
                    <span className="text-zinc-200 font-mono">{selectedDealer.phone}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenMessageModal}
                  className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 hover:bg-sky-500/10 border border-white/5 hover:border-sky-400/40 text-left transition-all cursor-pointer group"
                  title={`Send direct message to ${selectedDealer.email}`}
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono uppercase text-zinc-500 text-[10px] block">VIP CONCIERGE</span>
                      <span className="text-[9px] font-mono text-sky-400 uppercase tracking-wider flex items-center space-x-1">
                        <span>MESSAGE</span>
                        <Send className="w-2.5 h-2.5" />
                      </span>
                    </div>
                    <span className="text-zinc-200 group-hover:text-sky-300 font-mono truncate block transition-colors">
                      {selectedDealer.email}
                    </span>
                  </div>
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-3">
                  EXCLUSIVE SANCTUARY PRIVILEGES
                </span>
                <div className="flex flex-wrap gap-2">
                  {(selectedDealer.features || []).map((feat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-sky-500/10 border border-sky-400/20 text-xs text-sky-300 font-mono"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-zinc-400 font-light">
                  Direct appointment scheduling with certified BMW client advisors.
                </span>

                <button
                  onClick={() => {
                    sound.playChime();
                    onBookAtelier(selectedDealer);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg"
                >
                  SCHEDULE ATELIER VISIT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Area Email / Concierge Message Modal */}
      {msgModalOpen && (
        <div
          data-lenis-prevent="true"
          onClick={() => setMsgModalOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#090b10] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-auto"
          >
            <div className="px-6 py-4 border-b border-white/10 bg-black/60 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-sky-400 block">
                  DIRECT CONCIERGE DISPATCH // {selectedDealer.city}
                </span>
                <h3 className="text-base font-semibold text-white mt-0.5">
                  Message {selectedDealer.name}
                </h3>
                <span className="text-[11px] font-mono text-zinc-400 block">
                  To: <span className="text-sky-300">{selectedDealer.email}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMsgModalOpen(false)}
                className="p-2 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {msgSuccessCode ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h4 className="text-lg font-medium text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Your inquiry has been delivered to <span className="text-sky-300 font-mono">{selectedDealer.email}</span> and logged in the Atelier Concierge Desk.
                </p>
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-sky-400">
                  Ref: {msgSuccessCode}
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setMsgModalOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendInquiry} className="p-6 space-y-4 text-xs">
                {msgError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300">
                    {msgError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono uppercase text-[10px] text-zinc-400 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={msgForm.customer_name}
                      onChange={(e) => setMsgForm({ ...msgForm, customer_name: e.target.value })}
                      placeholder="e.g. Saravana"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-sky-400/60"
                    />
                  </div>
                  <div>
                    <label className="font-mono uppercase text-[10px] text-zinc-400 block mb-1">Your Email *</label>
                    <input
                      type="email"
                      value={msgForm.customer_email}
                      onChange={(e) => setMsgForm({ ...msgForm, customer_email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-sky-400/60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono uppercase text-[10px] text-zinc-400 block mb-1">Phone (Optional)</label>
                    <input
                      type="text"
                      value={msgForm.customer_phone}
                      onChange={(e) => setMsgForm({ ...msgForm, customer_phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-sky-400/60"
                    />
                  </div>
                  <div>
                    <label className="font-mono uppercase text-[10px] text-zinc-400 block mb-1">Subject</label>
                    <input
                      type="text"
                      value={msgForm.subject}
                      onChange={(e) => setMsgForm({ ...msgForm, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-sky-400/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono uppercase text-[10px] text-zinc-400 block mb-1">Message *</label>
                  <textarea
                    rows={4}
                    value={msgForm.message}
                    onChange={(e) => setMsgForm({ ...msgForm, message: e.target.value })}
                    placeholder={`Write your message to ${selectedDealer.city} BMW Atelier...`}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-sky-400/60 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <a
                    href={`mailto:${selectedDealer.email}?subject=${encodeURIComponent(msgForm.subject)}&body=${encodeURIComponent(msgForm.message)}`}
                    className="text-[11px] font-mono text-zinc-400 hover:text-sky-400 flex items-center space-x-1 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Or open in Mail App</span>
                  </a>

                  <button
                    type="submit"
                    disabled={msgSending}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{msgSending ? 'SENDING...' : 'SEND TO ATELIER'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
