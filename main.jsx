import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Landmark, Users, Calendar, Phone, Mail, Instagram, Facebook, Upload,
  Check, X, CreditCard, ShieldCheck, Lock, Receipt, ChevronDown,
  Star, MapPin, Clock, CheckCircle2, XCircle, Filter, ImagePlus,
  BadgeCheck, Hourglass, Ticket, Trash2, ArrowRight, Music4,
  Camera, MessageCircle, Send, Sparkles, UserCircle2, Wallet, PartyPopper,
  LogIn, LogOut, KeyRound
} from "lucide-react";

// Only this email address is allowed to authenticate into the admin dashboard.
// Change this constant to the manager's real email address.
const ADMIN_EMAIL = "manager@welcomecaesarea.co.il";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700;900&family=Rubik:wght@300;400;500;600;700&display=swap');`;
const display = { fontFamily: "'Frank Ruhl Libre', serif" };
const body = { fontFamily: "'Rubik', sans-serif" };

// ---------- Arch motif ----------
function ArchDivider({ tone = "gold" }) {
  const stroke = tone === "gold" ? "#C6A15B" : "#1C3357";
  const arches = Array.from({ length: 9 });
  return (
    <svg viewBox="0 0 720 40" className="w-full h-8" preserveAspectRatio="none">
      {arches.map((_, i) => (
        <path
          key={i}
          d={`M ${i * 80} 40 L ${i * 80} 16 A 12 12 0 0 1 ${i * 80 + 24} 16 L ${i * 80 + 24} 40`}
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          opacity="0.55"
        />
      ))}
    </svg>
  );
}

function ArchLogo() {
  return (
    <div className="relative w-14 h-14 shrink-0">
      <svg viewBox="0 0 56 56" className="w-14 h-14">
        <path d="M6 50 L6 26 A22 22 0 0 1 50 26 L50 50" fill="none" stroke="#C6A15B" strokeWidth="3.5" />
        <path d="M16 50 L16 28 A12 12 0 0 1 40 28 L40 50" fill="none" stroke="#C6A15B" strokeWidth="2" opacity="0.6" />
        <circle cx="28" cy="22" r="2.5" fill="#C6A15B" />
      </svg>
    </div>
  );
}

function ArchesRow({ count = 14, color = "#C6A15B", opacity = 0.5 }) {
  const arr = Array.from({ length: count });
  return (
    <svg viewBox={`0 0 ${count * 56} 90`} className="w-full h-full" preserveAspectRatio="none">
      {arr.map((_, i) => (
        <path
          key={i}
          d={`M ${i * 56} 90 L ${i * 56} 40 A 20 20 0 0 1 ${i * 56 + 40} 40 L ${i * 56 + 40} 90`}
          fill="none"
          stroke={color}
          strokeWidth="3"
          opacity={opacity}
        />
      ))}
    </svg>
  );
}

// ---------- Cover photo ----------
const coverThemes = {
  amphitheater: {
    label: "אמפיתיאטרון קיסריה",
    className: "bg-gradient-to-b from-sky-200 via-amber-100 to-stone-300",
  },
  gold: {
    label: "זהב ופחם מודרני",
    className: "bg-gradient-to-l from-slate-950 via-slate-900 to-amber-800",
  },
};

function CoverPhoto({ theme, customUrl, onOpenPicker }) {
  const isCustom = theme === "custom" && customUrl;
  const cls = isCustom ? "" : coverThemes[theme]?.className || coverThemes.amphitheater.className;
  return (
    <div
      className={`relative w-full h-48 sm:h-64 overflow-hidden ${cls}`}
      style={isCustom ? { backgroundImage: `url(${customUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}
    >
      <div className="absolute inset-0 opacity-70">
        <ArchesRow color={theme === "gold" ? "#C6A15B" : "#1C3357"} opacity={theme === "gold" ? 0.35 : 0.25} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
      <button
        onClick={onOpenPicker}
        className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-white/90 hover:bg-white text-slate-800 text-sm font-semibold px-4 py-2 rounded-full shadow-lg backdrop-blur transition"
      >
        <Camera className="w-4 h-4 text-amber-600" /> שנה תמונת נושא
      </button>
      <div className="absolute bottom-4 right-4 text-white/90 text-xs sm:text-sm flex items-center gap-1.5 bg-slate-950/40 px-3 py-1.5 rounded-full backdrop-blur">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> מתחם קבלת פנים לקהל המופעים
      </div>
    </div>
  );
}

function CoverPicker({ current, onSelect, onUpload, onClose }) {
  const fileRef = useRef(null);
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900" style={display}>שנה תמונת נושא</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3">
          {Object.entries(coverThemes).map(([key, t]) => (
            <button
              key={key}
              onClick={() => { onSelect(key); onClose(); }}
              className={`w-full flex items-center justify-between rounded-xl border-2 px-4 py-3 transition ${
                current === key ? "border-amber-400 bg-amber-50" : "border-stone-200 hover:border-stone-300"
              }`}
            >
              <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <ImagePlus className="w-4 h-4 text-amber-600" /> {t.label}
              </span>
              {current === key && <Check className="w-4 h-4 text-amber-600" />}
            </button>
          ))}
          <button
            onClick={() => fileRef.current?.click()}
            className={`w-full flex items-center justify-between rounded-xl border-2 px-4 py-3 transition ${
              current === "custom" ? "border-amber-400 bg-amber-50" : "border-stone-200 hover:border-stone-300"
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Upload className="w-4 h-4 text-amber-600" /> העלאת תמונה מהמחשב
            </span>
            {current === "custom" && <Check className="w-4 h-4 text-amber-600" />}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (ev) => { onUpload(ev.target.result); onClose(); };
              reader.readAsDataURL(file);
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ---------- Toast ----------
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] animate-[fadeIn_0.2s_ease-out]">
      <div className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-2xl border border-amber-400/30">
        <CheckCircle2 className="w-4 h-4 text-amber-400" />
        {toast}
      </div>
    </div>
  );
}

// ---------- Mock data ----------
const initialPending = [
  {
    id: "p1", name: "נועה שגיא", phone: "052-3341987", email: "noa.sagi@mail.com",
    instagram: "instagram.com/noa.ceramics", facebook: "",
    images: [], priceRange: "100-500", constant: true, constantWhere: "יריד וינטג' תל אביב, שוק הפשפשים יפו",
  },
  {
    id: "p2", name: "טל אברהמי", phone: "054-7729310", email: "tal.abr@mail.com",
    instagram: "", facebook: "facebook.com/tal.leather",
    images: [], priceRange: "500+", constant: false, constantWhere: "",
  },
];

const initialApproved = [
  { id: "a1", name: "מיכל רון", phone: "050-1122334", email: "michal.ron@mail.com", instagram: "instagram.com/michal.ceramics", priceRange: "up-to-100" },
  { id: "a2", name: "עידן כהן", phone: "053-9988771", email: "idan.cohen@mail.com", instagram: "", priceRange: "100-500" },
  { id: "a3", name: "שירה לוי", phone: "058-4455667", email: "shira.levi@mail.com", instagram: "instagram.com/shira.leather", priceRange: "500+" },
];

const categories = ["תכשיטים", "עבודות עור", "קרמיקה", "בגדים ואקססוריז", "אמנות ועיצוב", "אחר"];

const initialSlots = [
  {
    id: "s1", day: "יום חמישי", date: "07/05/2026", performer: "אגם בוחבוט", cap: 4, price: 250,
    bookings: [
      { id: "b1", artistName: "מיכל רון", category: "קרמיקה", paid: true, arrival: true, receipt: true },
      { id: "b2", artistName: "עידן כהן", category: "תכשיטים", paid: true, arrival: true, receipt: false },
    ],
  },
  {
    id: "s2", day: "יום שבת", date: "09/05/2026", performer: "שלמה ארצי", cap: 4, price: 250,
    bookings: [
      { id: "b3", artistName: "שירה לוי", category: "עבודות עור", paid: true, arrival: true, receipt: false },
    ],
  },
  { id: "s3", day: "יום רביעי", date: "13/05/2026", performer: "ג'ימבו ג'יי", cap: 4, price: 200, bookings: [] },
  { id: "s4", day: "יום רביעי", date: "20/05/2026", performer: "אביתר בנאי", cap: 4, price: 250, bookings: [] },
];

const priceRangeLabel = { "up-to-100": "עד 100 ₪", "100-500": "100–500 ₪", "500+": "500 ₪ ומעלה" };
const PRICE_TIERS = [200, 250];
const CAPACITY_OPTIONS = Array.from({ length: 10 }, (_, i) => i + 1);

function uid(prefix) {
  return `${prefix}${Math.random().toString(36).slice(2, 9)}`;
}

// ---------- Small UI atoms ----------
function SectionCard({ children, className = "" }) {
  return (
    <div className={`bg-white border border-stone-200 rounded-2xl shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function SectionHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 px-6 pt-6 pb-4 border-b border-stone-100">
      <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-amber-400" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-900" style={display}>{title}</h3>
        {subtitle && <p className="text-sm text-stone-500">{subtitle}</p>}
      </div>
    </div>
  );
}

function Field({ label, required, children, hint }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
        {label} {required && <span className="text-amber-600">*</span>}
      </span>
      {children}
      {hint && <span className="text-xs text-stone-400 mt-1 block">{hint}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition";

function Toggle({ checked, onChange, labelOn = "כן", labelOff = "לא" }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`inline-flex items-center gap-2 rounded-full px-1 py-1 transition ${
        checked ? "bg-emerald-600" : "bg-stone-300"
      }`}
      style={{ width: 68 }}
    >
      <span
        className={`w-6 h-6 rounded-full bg-white shadow flex items-center justify-center transition-transform ${
          checked ? "-translate-x-[38px]" : "translate-x-0"
        }`}
      />
      <span className="sr-only">{checked ? labelOn : labelOff}</span>
    </button>
  );
}

function Pill({ tone = "gold", children }) {
  const tones = {
    gold: "bg-amber-50 text-amber-700 border-amber-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    red: "bg-rose-50 text-rose-700 border-rose-200",
    slate: "bg-slate-100 text-slate-600 border-slate-200",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tones[tone]}`}>
      {children}
    </span>
  );
}

function ArtistNameButton({ name, onClick }) {
  return (
    <button
      onClick={() => onClick(name)}
      className="font-semibold text-slate-800 hover:text-amber-700 hover:underline underline-offset-2 transition text-right"
    >
      {name}
    </button>
  );
}

// ---------- Artist profile modal ----------
function ArtistProfileModal({ name, slots, contact, onClose }) {
  const history = useMemo(() => {
    const rows = [];
    slots.forEach((slot) => {
      slot.bookings
        .filter((b) => b.artistName === name)
        .forEach((b) => rows.push({ ...b, day: slot.day, date: slot.date, performer: slot.performer, price: slot.price }));
    });
    return rows;
  }, [slots, name]);

  const totalPaid = history.filter((h) => h.paid).reduce((sum, h) => sum + (h.price || 0), 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden max-h-[85vh] flex flex-col">
        <div className="bg-slate-900 px-6 py-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-amber-500 flex items-center justify-center">
              <UserCircle2 className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <div className="text-white font-bold" style={display}>תמצית נתוני אומן</div>
              <div className="text-amber-400 text-sm">{name}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-center gap-1.5 text-amber-700 text-xs font-medium mb-1"><Wallet className="w-3.5 h-3.5" /> סך הכל שולם למתחם</div>
              <div className="text-2xl font-black text-slate-900" style={display}>{totalPaid} ₪</div>
            </div>
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-4">
              <div className="flex items-center gap-1.5 text-stone-500 text-xs font-medium mb-1"><Calendar className="w-3.5 h-3.5" /> מספר מופעים</div>
              <div className="text-2xl font-black text-slate-900" style={display}>{history.length}</div>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-700 mb-2">היסטוריית מופעים במתחם</div>
            {history.length === 0 ? (
              <p className="text-sm text-stone-400 border border-dashed border-stone-200 rounded-xl p-4 text-center">אין עדיין השתתפות רשומה במתחם.</p>
            ) : (
              <div className="space-y-2">
                {history.map((h) => (
                  <div key={h.id} className="flex items-center justify-between text-sm border border-stone-200 rounded-lg px-3 py-2">
                    <div>
                      <div className="font-medium text-slate-800">{h.day}, {h.date}</div>
                      <div className="text-xs text-stone-400 flex items-center gap-1"><Music4 className="w-3 h-3 text-amber-600" />{h.performer} · {h.category}</div>
                    </div>
                    <Pill tone={h.paid ? "green" : "red"}>{h.paid ? `שולם · ${h.price} ₪` : "לא שולם"}</Pill>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-700 mb-2">יצירת קשר מהירה</div>
            <div className="flex flex-wrap gap-2">
              {contact?.phone && (
                <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-1.5 text-sm bg-stone-50 border border-stone-200 hover:border-amber-300 rounded-full px-3 py-1.5 transition text-slate-700">
                  <Phone className="w-3.5 h-3.5 text-amber-600" /> {contact.phone}
                </a>
              )}
              {contact?.email && (
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 text-sm bg-stone-50 border border-stone-200 hover:border-amber-300 rounded-full px-3 py-1.5 transition text-slate-700">
                  <Mail className="w-3.5 h-3.5 text-amber-600" /> {contact.email}
                </a>
              )}
              {contact?.instagram && (
                <a href={`https://${contact.instagram.replace(/^https?:\/\//, "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm bg-stone-50 border border-stone-200 hover:border-amber-300 rounded-full px-3 py-1.5 transition text-slate-700">
                  <Instagram className="w-3.5 h-3.5 text-amber-600" /> אינסטגרם
                </a>
              )}
              {!contact?.phone && !contact?.email && !contact?.instagram && (
                <span className="text-sm text-stone-400">אין פרטי קשר זמינים.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Registration Form ----------
function RegistrationForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", instagram: "", facebook: "",
    priceRange: "up-to-100", constant: false, constantWhere: "",
  });
  const [images, setImages] = useState([]);

  const canSubmit = form.name.trim() && form.phone.trim() && form.email.trim();

  function handleFiles(e) {
    const files = Array.from(e.target.files || []).slice(0, 6);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages((prev) => [...prev, { id: uid("img"), url: ev.target.result, name: file.name }]);
      };
      reader.readAsDataURL(file);
    });
  }

  function removeImage(id) {
    setImages((prev) => prev.filter((i) => i.id !== id));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ ...form, images: images.map((i) => ({ name: i.name, url: i.url })) });
    setForm({ name: "", phone: "", email: "", instagram: "", facebook: "", priceRange: "up-to-100", constant: false, constantWhere: "" });
    setImages([]);
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="שם האומן" required>
          <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="לדוגמה: דניאל אבידור" />
        </Field>
        <Field label="מספר טלפון" required>
          <div className="relative">
            <Phone className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3" />
            <input className={inputCls + " pr-9"} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="050-0000000" />
          </div>
        </Field>
        <Field label="כתובת אימייל" required>
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3" />
            <input className={inputCls + " pr-9"} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@mail.com" />
          </div>
        </Field>
        <Field label="טווח מחירים">
          <div className="relative">
            <select className={inputCls + " appearance-none pl-9"} value={form.priceRange} onChange={(e) => setForm({ ...form, priceRange: e.target.value })}>
              <option value="up-to-100">עד 100 ₪</option>
              <option value="100-500">100–500 ₪</option>
              <option value="500+">500 ₪ ומעלה</option>
            </select>
            <ChevronDown className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 left-3 pointer-events-none" />
          </div>
        </Field>
        <Field label="קישור לדף אינסטגרם" hint="שדה לא חובה">
          <div className="relative">
            <Instagram className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3" />
            <input className={inputCls + " pr-9"} value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} placeholder="instagram.com/username" />
          </div>
        </Field>
        <Field label="קישור לדף פייסבוק" hint="שדה לא חובה">
          <div className="relative">
            <Facebook className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3" />
            <input className={inputCls + " pr-9"} value={form.facebook} onChange={(e) => setForm({ ...form, facebook: e.target.value })} placeholder="facebook.com/username" />
          </div>
        </Field>
      </div>

      <Field label="העלאת תמונות של היצירות">
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-stone-300 rounded-xl py-8 cursor-pointer hover:border-amber-400 hover:bg-amber-50/30 transition">
          <Upload className="w-6 h-6 text-amber-600" />
          <span className="text-sm text-stone-500">לחצו כדי להעלות תמונות (ניתן לבחור מספר קבצים)</span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
        </label>
        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-3">
            {images.map((img) => (
              <div key={img.id} className="relative group aspect-square rounded-lg overflow-hidden border border-stone-200">
                <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(img.id)}
                  className="absolute top-1 left-1 w-5 h-5 bg-slate-900/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ))}
          </div>
        )}
      </Field>

      <div className="bg-stone-50 rounded-xl p-4 border border-stone-200">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="text-sm font-medium text-slate-700">האם מציג באופן קבוע בירידים קיימים?</span>
          <Toggle checked={form.constant} onChange={(v) => setForm({ ...form, constant: v })} />
        </div>
        {form.constant && (
          <div className="mt-3">
            <input
              className={inputCls}
              placeholder="באילו ירידים? לדוגמה: יריד נמל תל אביב"
              value={form.constantWhere}
              onChange={(e) => setForm({ ...form, constantWhere: e.target.value })}
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full sm:w-auto inline-flex items-center gap-2 justify-center bg-slate-900 disabled:bg-stone-300 disabled:cursor-not-allowed hover:bg-slate-800 text-amber-400 disabled:text-stone-500 font-semibold px-8 py-3 rounded-xl transition"
      >
        <BadgeCheck className="w-5 h-5" />
        שליחת בקשת הרשמה
      </button>
    </form>
  );
}

// ---------- Booking tab ----------
function BookingTab({ approved, slots, onPay, paymentLinks }) {
  const [artistId, setArtistId] = useState("");
  const [category, setCategory] = useState("");
  const [activeSlot, setActiveSlot] = useState(null);
  const [linkOpened, setLinkOpened] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const artist = approved.find((a) => a.id === artistId);
  const readyToBook = artistId && category;
  const activeUrl = activeSlot ? paymentLinks[activeSlot.price] : "";

  function openPayment(slot) {
    if (!readyToBook) return;
    setLinkOpened(false);
    setActiveSlot(slot);
  }

  function goToPaymentLink() {
    if (!activeUrl) return;
    window.open(activeUrl, "_blank", "noopener,noreferrer");
    setLinkOpened(true);
  }

  function completeReservation() {
    if (!activeSlot) return;
    // Fully automated self-service flow: once the artist confirms payment on
    // the manager's custom Cardcom link, the spot is secured immediately and
    // automatically on a first-come, first-served basis, the artist is added
    // to the public roster, and arrival is confirmed — no manager step required.
    const booking = {
      id: uid("b"),
      artistName: artist.name,
      category,
      paid: true,
      arrival: true,
      receipt: false,
    };
    onPay(activeSlot.id, booking);
    setReceipt({ slot: activeSlot, booking });
    setActiveSlot(null);
    setLinkOpened(false);
  }

  return (
    <div className="p-6 space-y-6">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="בחרו את שמכם (אומנים מאושרים בלבד)" required>
          <div className="relative">
            <select className={inputCls + " appearance-none pl-9"} value={artistId} onChange={(e) => setArtistId(e.target.value)}>
              <option value="">בחרו אומן/ית...</option>
              {approved.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 left-3 pointer-events-none" />
          </div>
        </Field>
        <Field label="מה תמכרו בדוכן?" required>
          <div className="relative">
            <select className={inputCls + " appearance-none pl-9"} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">בחרו קטגוריה...</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 left-3 pointer-events-none" />
          </div>
        </Field>
      </div>
      {!readyToBook && (
        <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
          יש לבחור שם וקטגוריית מכירה לפני שריון תאריך.
        </p>
      )}

      <div className="space-y-4">
        {slots.map((slot) => {
          const left = slot.cap - slot.bookings.length;
          const full = left <= 0;
          return (
            <div key={slot.id} className="border border-stone-200 rounded-xl p-4 bg-stone-50/50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-900 flex flex-col items-center justify-center text-amber-400 shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900" style={display}>{slot.day}, {slot.date}</div>
                    <div className="text-sm text-stone-500 flex items-center gap-2 flex-wrap">
                      <span className="flex items-center gap-1"><Music4 className="w-3.5 h-3.5 text-amber-600" /> מופע: {slot.performer}</span>
                      <Pill tone="gold">עלות דוכן: {slot.price} ₪</Pill>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 rounded-full bg-stone-200 overflow-hidden">
                        <div className="h-full bg-amber-500" style={{ width: `${(slot.bookings.length / slot.cap) * 100}%` }} />
                      </div>
                      <span className={full ? "text-rose-600 font-semibold" : "text-stone-600"}>
                        {full ? "נמכר כולו" : `נותרו ${left} מתוך ${slot.cap} מקומות`}
                      </span>
                    </div>
                  </div>
                  <button
                    disabled={full || !readyToBook}
                    onClick={() => openPayment(slot)}
                    className="inline-flex items-center gap-2 bg-slate-900 disabled:bg-stone-300 disabled:cursor-not-allowed hover:bg-slate-800 text-amber-400 disabled:text-stone-500 text-sm font-semibold px-4 py-2.5 rounded-lg transition whitespace-nowrap"
                  >
                    <Ticket className="w-4 h-4" />
                    שריין מקום והמשך לתשלום
                  </button>
                </div>
              </div>

              {/* Public roster visibility */}
              <div className="border-t border-stone-200 pt-3">
                <div className="text-xs font-semibold text-stone-500 mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-amber-600" /> מי איתי ביריד?
                </div>
                {slot.bookings.length === 0 ? (
                  <p className="text-xs text-stone-400">עדיין לא נרשמו אומנים לתאריך זה — היו הראשונים!</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {slot.bookings.map((b) => (
                      <span key={b.id} className="inline-flex items-center gap-1.5 text-xs bg-white border border-stone-200 rounded-full px-3 py-1.5 text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {b.artistName} · {b.category}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cardcom payment redirect modal */}
      {activeSlot && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => setActiveSlot(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-l from-slate-900 to-slate-800 px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <Lock className="w-4 h-4 text-amber-400" />
                <span className="font-bold" style={display}>סליקה מאובטחת · Cardcom</span>
              </div>
              <button onClick={() => setActiveSlot(null)} className="text-white/70 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 pt-5 flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                <ShieldCheck className="w-4 h-4" /> תשלום מאובטח SSL
              </div>
              <div className="text-stone-500">{activeSlot.day}, {activeSlot.date}</div>
            </div>
            <div className="px-6 py-3">
              <div className="flex items-center justify-between border-y border-stone-100 py-3">
                <span className="text-stone-500 text-sm">סה"כ לתשלום</span>
                <span className="text-2xl font-black text-slate-900" style={display}>{activeSlot.price} ₪</span>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2 space-y-3">
              {activeUrl ? (
                <>
                  <button
                    onClick={goToPaymentLink}
                    className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-3 rounded-xl transition"
                  >
                    <Lock className="w-4 h-4" /> מעבר לתשלום מאובטח (Cardcom)
                  </button>
                  <p className="text-xs text-stone-400 text-center">ייפתח דף תשלום מאובטח בלשונית חדשה</p>

                  <div className={`rounded-xl border p-4 mt-2 ${linkOpened ? "border-amber-300 bg-amber-50" : "border-stone-200 bg-stone-50 opacity-60"}`}>
                    <p className="text-sm text-slate-700 mb-3">
                      לאחר השלמת התשלום בלשונית שנפתחה, אשרו כאן לסיום השריון:
                    </p>
                    <button
                      disabled={!linkOpened}
                      onClick={completeReservation}
                      className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 disabled:bg-stone-300 disabled:cursor-not-allowed text-amber-400 disabled:text-stone-500 font-semibold py-2.5 rounded-xl hover:bg-slate-800 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" /> אישור השלמת תשלום ושריון מקום
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl p-4 text-center">
                  קישור הסליקה עבור מחיר {activeSlot.price} ₪ טרם הוגדר על ידי המנהל. יש לפנות למנהל המתחם.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Receipt success */}
      {receipt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => setReceipt(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
              <PartyPopper className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1" style={display}>התשלום התקבל בהצלחה!</h3>
            <p className="text-sm text-stone-500 mb-4">המקום שוריין אוטומטית ואתם רשומים כעת ברשימת הדוכנים הפומבית:</p>
            <div className="bg-stone-50 rounded-xl p-4 text-sm space-y-1 text-right border border-stone-200">
              <div className="flex justify-between"><span className="text-stone-500">תאריך</span><span className="font-medium text-slate-800">{receipt.slot.day}, {receipt.slot.date}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">מופע</span><span className="font-medium text-slate-800">{receipt.slot.performer}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">אומן/ית</span><span className="font-medium text-slate-800">{receipt.booking.artistName}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">קטגוריה</span><span className="font-medium text-slate-800">{receipt.booking.category}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">סטטוס הגעה</span><Pill tone="green">אושר אוטומטית</Pill></div>
              <div className="flex justify-between"><span className="text-stone-500">סכום</span><span className="font-bold text-amber-600">{receipt.slot.price} ₪</span></div>
            </div>
            <button onClick={() => setReceipt(null)} className="w-full mt-5 bg-slate-900 text-amber-400 font-semibold py-2.5 rounded-xl hover:bg-slate-800 transition">סגירה</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Admin: pending requests ----------
function PendingRequests({ pending, onApproveClick, onReject, onArtistClick }) {
  return (
    <div className="p-6">
      {pending.length === 0 ? (
        <p className="text-stone-400 text-sm py-10 text-center">אין בקשות הרשמה ממתינות כרגע.</p>
      ) : (
        <div className="space-y-4">
          {pending.map((p) => (
            <div key={p.id} className="border border-stone-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2 text-sm">
                <div>
                  <div className="text-stone-400 text-xs">שם האומן</div>
                  <ArtistNameButton name={p.name} onClick={onArtistClick} />
                </div>
                <div>
                  <div className="text-stone-400 text-xs flex items-center gap-1"><Phone className="w-3 h-3" /> טלפון</div>
                  <div className="text-slate-700">{p.phone}</div>
                </div>
                <div>
                  <div className="text-stone-400 text-xs flex items-center gap-1"><Mail className="w-3 h-3" /> אימייל</div>
                  <div className="text-slate-700">{p.email}</div>
                </div>
                <div>
                  <div className="text-stone-400 text-xs">טווח מחירים</div>
                  <Pill tone="gold">{priceRangeLabel[p.priceRange]}</Pill>
                </div>
                <div className="sm:col-span-2 lg:col-span-2">
                  <div className="text-stone-400 text-xs">מציג באופן קבוע בירידים?</div>
                  <div className="text-slate-700">
                    {p.constant ? <Pill tone="green">כן — {p.constantWhere || "לא צויין"}</Pill> : <Pill tone="slate">לא</Pill>}
                  </div>
                </div>
                <div className="sm:col-span-2 lg:col-span-2 flex gap-3">
                  {p.instagram && <a className="text-xs text-amber-700 flex items-center gap-1 hover:underline" href={`https://${p.instagram.replace(/^https?:\/\//,"")}`} target="_blank" rel="noreferrer"><Instagram className="w-3.5 h-3.5" />{p.instagram}</a>}
                  {p.facebook && <a className="text-xs text-amber-700 flex items-center gap-1 hover:underline" href={`https://${p.facebook.replace(/^https?:\/\//,"")}`} target="_blank" rel="noreferrer"><Facebook className="w-3.5 h-3.5" />{p.facebook}</a>}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => onApproveClick(p)} className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
                  <Check className="w-4 h-4" /> אישור אומן
                </button>
                <button onClick={() => onReject(p.id)} className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold px-4 py-2 rounded-lg border border-rose-200 transition">
                  <X className="w-4 h-4" /> דחייה
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Admin login gate ----------
function AdminLoginModal({ onSuccess, onClose }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      setError("");
      onSuccess();
    } else {
      setError("כתובת המייל אינה מורשית לכניסה לממשק הניהול.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={onClose}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-full bg-slate-900 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="font-bold text-slate-900" style={display}>כניסת מנהל</div>
            <div className="text-xs text-stone-500">גישה מוגבלת לכתובת המייל המורשית בלבד</div>
          </div>
        </div>
        <div className="mt-4">
          <Field label="כתובת אימייל" required>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3" />
              <input
                autoFocus
                type="email"
                className={inputCls + " pr-9"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                dir="ltr"
              />
            </div>
          </Field>
          {error && <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 mt-2">{error}</p>}
        </div>
        <button type="submit" className="w-full mt-4 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-semibold py-2.5 rounded-xl transition">
          <LogIn className="w-4 h-4" /> כניסה
        </button>
        <button type="button" onClick={onClose} className="w-full text-center text-xs text-stone-400 hover:text-stone-600 mt-3">ביטול</button>
      </form>
    </div>
  );
}

// ---------- Approval channel modal ----------
function ApproveChannelModal({ artist, onChoose, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
            <Send className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="font-bold text-slate-900" style={display}>אישור {artist.name}</div>
            <div className="text-xs text-stone-500">כיצד תרצה לשלוח את הודעת האישור לאמן?</div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={() => onChoose("וואטסאפ")}
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition"
          >
            <MessageCircle className="w-5 h-5" /> שלח בוואטסאפ
          </button>
          <button
            onClick={() => onChoose("מייל")}
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-semibold py-3 rounded-xl transition"
          >
            <Mail className="w-5 h-5" /> שלח במייל
          </button>
        </div>
        <button onClick={onClose} className="w-full text-center text-xs text-stone-400 hover:text-stone-600 mt-4">ביטול</button>
      </div>
    </div>
  );
}

// ---------- Admin: master tracker ----------
function ConcertEventCard({ slot, onToggleReceipt, onArtistClick, onUpdateCap, onUpdatePrice, paidFilter, arrivalFilter }) {
  const rows = slot.bookings.filter((r) => {
    if (paidFilter === "paid" && !r.paid) return false;
    if (paidFilter === "unpaid" && r.paid) return false;
    if (arrivalFilter === "confirmed" && !r.arrival) return false;
    if (arrivalFilter === "pending" && r.arrival) return false;
    return true;
  });
  const full = slot.bookings.length >= slot.cap;

  return (
    <div className="border border-stone-200 rounded-xl overflow-hidden">
      <div className="bg-slate-900 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
            <Music4 className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <div className="text-white font-bold" style={display}>{slot.day}, {slot.date}</div>
            <div className="text-amber-400 text-sm">{slot.performer}</div>
          </div>
        </div>
        <div className="flex items-center flex-wrap gap-4">
          <label className="flex items-center gap-2 text-xs text-stone-300">
            מקומות:
            <select
              className="bg-slate-800 text-white text-sm rounded-lg px-2 py-1.5 border border-slate-700"
              value={slot.cap}
              onChange={(e) => onUpdateCap(slot.id, Number(e.target.value))}
            >
              {CAPACITY_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs text-stone-300">
            מחיר:
            <select
              className="bg-slate-800 text-white text-sm rounded-lg px-2 py-1.5 border border-slate-700"
              value={slot.price}
              onChange={(e) => onUpdatePrice(slot.id, Number(e.target.value))}
            >
              {PRICE_TIERS.map((p) => (
                <option key={p} value={p}>{p} ₪</option>
              ))}
            </select>
          </label>
          <Pill tone={full ? "red" : "green"}>
            {slot.bookings.length}/{slot.cap} {full ? "· נמכר כולו" : "תפוסים"}
          </Pill>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="text-sm text-stone-400 text-center py-6">
          {slot.bookings.length === 0 ? "עדיין לא נרשמו אומנים לתאריך זה." : "אין רשומות תואמות לסינון שנבחר."}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-right border-b border-stone-200">
                <th className="px-4 py-2.5 font-semibold">שם האומן בדוכן</th>
                <th className="px-4 py-2.5 font-semibold">מה מוכר</th>
                <th className="px-4 py-2.5 font-semibold text-center">אישור הגעה</th>
                <th className="px-4 py-2.5 font-semibold text-center">שילם</th>
                <th className="px-4 py-2.5 font-semibold text-center">קיבל קבלה</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-stone-100 hover:bg-stone-50/60">
                  <td className="px-4 py-3"><ArtistNameButton name={r.artistName} onClick={onArtistClick} /></td>
                  <td className="px-4 py-3"><Pill tone="slate">{r.category}</Pill></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      {r.arrival ? (
                        <Pill tone="green"><span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" />אושר אוטומטית</span></Pill>
                      ) : (
                        <Pill tone="slate"><span className="flex items-center gap-1"><Hourglass className="w-3.5 h-3.5" />ממתין</span></Pill>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      {r.paid ? <Pill tone="green"><span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" />שולם</span></Pill> : <Pill tone="red"><span className="flex items-center gap-1"><XCircle className="w-3.5 h-3.5" />לא שולם</span></Pill>}
                    </div>
                  </td>
                  <td className="px-4 py-3"><div className="flex justify-center"><Toggle checked={r.receipt} onChange={(v) => onToggleReceipt(slot.id, r.id, v)} /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ConcertGroupedTracker({ slots, onToggleReceipt, onArtistClick, onUpdateCap, onUpdatePrice }) {
  const [paidFilter, setPaidFilter] = useState("all");
  const [arrivalFilter, setArrivalFilter] = useState("all");

  return (
    <div className="p-6 space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-stone-500"><Filter className="w-4 h-4" /> סינון:</div>
        <select className="text-sm rounded-lg border border-stone-300 px-3 py-1.5" value={paidFilter} onChange={(e) => setPaidFilter(e.target.value)}>
          <option value="all">כל התשלומים</option>
          <option value="paid">שילמו</option>
          <option value="unpaid">לא שילמו</option>
        </select>
        <select className="text-sm rounded-lg border border-stone-300 px-3 py-1.5" value={arrivalFilter} onChange={(e) => setArrivalFilter(e.target.value)}>
          <option value="all">כל ההגעות</option>
          <option value="confirmed">אישרו הגעה</option>
          <option value="pending">טרם אישרו</option>
        </select>
        <span className="text-xs text-stone-400 flex items-center gap-1 mr-auto">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> הגעה ותשלום מתעדכנים אוטומטית עם השלמת התשלום
        </span>
      </div>

      <div className="space-y-4">
        {slots.map((slot) => (
          <ConcertEventCard
            key={slot.id}
            slot={slot}
            onToggleReceipt={onToggleReceipt}
            onArtistClick={onArtistClick}
            onUpdateCap={onUpdateCap}
            onUpdatePrice={onUpdatePrice}
            paidFilter={paidFilter}
            arrivalFilter={arrivalFilter}
          />
        ))}
      </div>
    </div>
  );
}

// ---------- Admin: payment link settings ----------
function PaymentLinksSettings({ paymentLinks, onUpdate }) {
  return (
    <div className="p-6 space-y-4">
      <p className="text-sm text-stone-500">
        הזינו את קישור הסליקה החיצוני של Cardcom עבור כל תמחור. כאשר אומן לוחץ על "שריין מקום והמשך לתשלום", הוא יופנה לקישור המתאים למחיר האירוע שנבחר.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        {PRICE_TIERS.map((tier) => (
          <Field key={tier} label={`קישור תשלום עבור מחיר ${tier} ₪`}>
            <div className="relative">
              <CreditCard className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3" />
              <input
                className={inputCls + " pr-9"}
                placeholder="https://secure.cardcom.solutions/..."
                value={paymentLinks[tier] || ""}
                onChange={(e) => onUpdate(tier, e.target.value)}
                dir="ltr"
              />
            </div>
          </Field>
        ))}
      </div>
    </div>
  );
}

// ---------- Main App ----------
export default function App() {
  const [view, setView] = useState("public");
  const [publicTab, setPublicTab] = useState("register");
  const [pending, setPending] = useState(initialPending);
  const [approved, setApproved] = useState(initialApproved);
  const [slots, setSlots] = useState(initialSlots);
  const [successModal, setSuccessModal] = useState(false);

  const [coverTheme, setCoverTheme] = useState("amphitheater");
  const [customCoverUrl, setCustomCoverUrl] = useState(null);
  const [showCoverPicker, setShowCoverPicker] = useState(false);

  const [approveTarget, setApproveTarget] = useState(null);
  const [toast, setToast] = useState(null);
  const [profileArtist, setProfileArtist] = useState(null);

  const [paymentLinks, setPaymentLinks] = useState({ 200: "", 250: "" });

  const [isAdminAuthed, setIsAdminAuthed] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  function handleRegister(data) {
    setPending((prev) => [...prev, { id: uid("p"), ...data }]);
    setSuccessModal(true);
  }

  function handleApproveClick(p) {
    setApproveTarget(p);
  }

  function handleApproveChoose(channel) {
    const p = approveTarget;
    if (!p) return;
    setApproved((prev) => [...prev, { id: uid("a"), name: p.name, phone: p.phone, email: p.email, instagram: p.instagram, priceRange: p.priceRange }]);
    setPending((prev) => prev.filter((x) => x.id !== p.id));
    setApproveTarget(null);
    setToast(`הודעת אישור נשלחה בהצלחה ב-${channel}!`);
  }

  function handleReject(id) {
    setPending((prev) => prev.filter((x) => x.id !== id));
  }

  function handlePay(slotId, booking) {
    setSlots((prev) => prev.map((s) => (s.id === slotId ? { ...s, bookings: [...s.bookings, booking] } : s)));
  }

  function handleToggleReceipt(slotId, bookingId, value) {
    setSlots((prev) =>
      prev.map((s) =>
        s.id !== slotId
          ? s
          : { ...s, bookings: s.bookings.map((b) => (b.id === bookingId ? { ...b, receipt: value } : b)) }
      )
    );
  }

  function handleUpdateCap(slotId, cap) {
    setSlots((prev) => prev.map((s) => (s.id === slotId ? { ...s, cap } : s)));
  }

  function handleUpdatePrice(slotId, price) {
    setSlots((prev) => prev.map((s) => (s.id === slotId ? { ...s, price } : s)));
  }

  function handleUpdatePaymentLink(tier, url) {
    setPaymentLinks((prev) => ({ ...prev, [tier]: url }));
  }

  function handleAdminNavClick() {
    if (isAdminAuthed) {
      setView("admin");
    } else {
      setShowAdminLogin(true);
    }
  }

  function handleAdminLoginSuccess() {
    setIsAdminAuthed(true);
    setShowAdminLogin(false);
    setView("admin");
  }

  function handleAdminLogout() {
    setIsAdminAuthed(false);
    setView("public");
  }

  function findContact(name) {
    const a = approved.find((x) => x.name === name);
    if (a) return { phone: a.phone, email: a.email, instagram: a.instagram };
    const p = pending.find((x) => x.name === name);
    if (p) return { phone: p.phone, email: p.email, instagram: p.instagram };
    return {};
  }

  const totalBooked = slots.reduce((sum, s) => sum + s.bookings.length, 0);
  const totalPaid = slots.reduce((sum, s) => sum + s.bookings.filter((b) => b.paid).length, 0);

  return (
    <div dir="rtl" className="min-h-screen bg-stone-50" style={body}>
      <style>{FONT_IMPORT}</style>

      <CoverPhoto theme={coverTheme} customUrl={customCoverUrl} onOpenPicker={() => setShowCoverPicker(true)} />

      {/* Header */}
      <header className="bg-slate-900 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-6 pb-3 flex items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <ArchLogo />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white leading-tight" style={display}>
                מתחם <span className="text-amber-400">Welcome</span> קיסריה
              </h1>
              <p className="text-stone-300 text-sm flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> ניהול דוכני אומנות · פארק לאומי קיסריה
              </p>
            </div>
          </div>
          <nav className="flex bg-slate-800 rounded-xl p-1 gap-1">
            <button
              onClick={() => setView("public")}
              className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition ${
                view === "public" ? "bg-amber-500 text-slate-900" : "text-stone-300 hover:text-white"
              }`}
            >
              <Users className="w-4 h-4" /> ממשק אומנים
            </button>
            <button
              onClick={handleAdminNavClick}
              className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition ${
                view === "admin" ? "bg-amber-500 text-slate-900" : "text-stone-300 hover:text-white"
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> ממשק מנהל
            </button>
            {isAdminAuthed && (
              <button
                onClick={handleAdminLogout}
                title="התנתקות ממשק מנהל"
                className="flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg text-stone-300 hover:text-white hover:bg-slate-700 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </nav>
        </div>
        <div className="relative z-10"><ArchDivider tone="gold" /></div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {view === "public" && (
          <>
            <div className="flex gap-2">
              <button
                onClick={() => setPublicTab("register")}
                className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full border transition ${
                  publicTab === "register" ? "bg-slate-900 text-amber-400 border-slate-900" : "bg-white text-slate-600 border-stone-300 hover:border-slate-400"
                }`}
              >
                <BadgeCheck className="w-4 h-4" /> טופס הרשמה לאומנים חדשים
              </button>
              <button
                onClick={() => setPublicTab("booking")}
                className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full border transition ${
                  publicTab === "booking" ? "bg-slate-900 text-amber-400 border-slate-900" : "bg-white text-slate-600 border-stone-300 hover:border-slate-400"
                }`}
              >
                <Calendar className="w-4 h-4" /> הזמנת תאריך ותשלום
              </button>
            </div>

            <SectionCard>
              {publicTab === "register" ? (
                <>
                  <SectionHeader icon={Star} title="הרשמת אומנים חדשים" subtitle="מלאו את הפרטים ותמונות היצירה — הבקשה תיבחן ע״י הצוות" />
                  <RegistrationForm onSubmit={handleRegister} />
                </>
              ) : (
                <>
                  <SectionHeader icon={Ticket} title="הזמנת תאריך ותשלום" subtitle="לאומנים מאושרים בלבד · מספר המקומות נקבע לכל מופע בנפרד · רישום אוטומטי מיידי לאחר תשלום" />
                  <BookingTab approved={approved} slots={slots} onPay={handlePay} paymentLinks={paymentLinks} />
                </>
              )}
            </SectionCard>
          </>
        )}

        {view === "admin" && isAdminAuthed && (
          <>
            <div className="grid sm:grid-cols-3 gap-4">
              <SectionCard className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-amber-50 flex items-center justify-center"><Hourglass className="w-5 h-5 text-amber-600" /></div>
                <div>
                  <div className="text-2xl font-black text-slate-900" style={display}>{pending.length}</div>
                  <div className="text-xs text-stone-500">בקשות ממתינות</div>
                </div>
              </SectionCard>
              <SectionCard className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-emerald-50 flex items-center justify-center"><Users className="w-5 h-5 text-emerald-600" /></div>
                <div>
                  <div className="text-2xl font-black text-slate-900" style={display}>{approved.length}</div>
                  <div className="text-xs text-stone-500">אומנים מאושרים</div>
                </div>
              </SectionCard>
              <SectionCard className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center"><Ticket className="w-5 h-5 text-slate-700" /></div>
                <div>
                  <div className="text-2xl font-black text-slate-900" style={display}>{totalPaid}/{totalBooked || 0}</div>
                  <div className="text-xs text-stone-500">דוכנים ששולמו מתוך שוריינו</div>
                </div>
              </SectionCard>
            </div>

            <SectionCard>
              <SectionHeader icon={Hourglass} title="בקשות ממתינות לאישור" subtitle="בדקו את פרטי האומן ואשרו או דחו את בקשת ההצטרפות" />
              <PendingRequests pending={pending} onApproveClick={handleApproveClick} onReject={handleReject} onArtistClick={setProfileArtist} />
            </SectionCard>

            <SectionCard>
              <SectionHeader icon={CreditCard} title="הגדרות קישורי תשלום (Cardcom)" subtitle="קישורי סליקה חיצוניים לפי מחיר האירוע" />
              <PaymentLinksSettings paymentLinks={paymentLinks} onUpdate={handleUpdatePaymentLink} />
            </SectionCard>

            <SectionCard>
              <SectionHeader icon={Receipt} title="מעקב אומנים מאושרים ותשלומים לפי מופע" subtitle="ריכוז לפי תאריך מופע — קביעת מקומות ומחיר לכל אירוע, עדכון אוטומטי של הגעה ותשלום, קבלה מאושרת ידנית" />
              <ConcertGroupedTracker
                slots={slots}
                onToggleReceipt={handleToggleReceipt}
                onArtistClick={setProfileArtist}
                onUpdateCap={handleUpdateCap}
                onUpdatePrice={handleUpdatePrice}
              />
            </SectionCard>
          </>
        )}
      </main>

      <footer className="mt-4">
        <ArchDivider tone="navy" />
        <div className="text-center text-xs text-stone-400 pb-6">מתחם Welcome קיסריה · פארק לאומי קיסריה</div>
      </footer>

      {/* Registration success modal */}
      {successModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => setSuccessModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-4">
              <BadgeCheck className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1" style={display}>הבקשה נשלחה בהצלחה!</h3>
            <p className="text-sm text-stone-500 mb-5">בקשתך ממתינה כעת לאישור מנהל המתחם. תקבלו עדכון בהודעת אימייל או טלפון.</p>
            <button onClick={() => setSuccessModal(false)} className="w-full bg-slate-900 text-amber-400 font-semibold py-2.5 rounded-xl hover:bg-slate-800 transition">הבנתי, תודה</button>
          </div>
        </div>
      )}

      {showCoverPicker && (
        <CoverPicker
          current={coverTheme}
          onSelect={setCoverTheme}
          onUpload={(url) => { setCustomCoverUrl(url); setCoverTheme("custom"); }}
          onClose={() => setShowCoverPicker(false)}
        />
      )}

      {showAdminLogin && (
        <AdminLoginModal onSuccess={handleAdminLoginSuccess} onClose={() => setShowAdminLogin(false)} />
      )}

      {approveTarget && (
        <ApproveChannelModal artist={approveTarget} onChoose={handleApproveChoose} onClose={() => setApproveTarget(null)} />
      )}

      {profileArtist && (
        <ArtistProfileModal
          name={profileArtist}
          slots={slots}
          contact={findContact(profileArtist)}
          onClose={() => setProfileArtist(null)}
        />
      )}

      <Toast toast={toast} />
    </div>
  );
}
