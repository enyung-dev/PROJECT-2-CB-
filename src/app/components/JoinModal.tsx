import { useState } from "react";
import { X, CheckCircle2, Clock, MessageSquare, Send, CreditCard, Smartphone, Building2, QrCode, Loader2 } from "lucide-react";
import { Club, MEMBERSHIP_META } from "../data/clubs";
import { Button } from "./ui/button";

interface JoinModalProps {
  club: Club;
  onClose: () => void;
  onSuccess: (clubId: string, type: "joined" | "pending") => void;
}

type Step = "main" | "submitting" | "success" | "pending";

function QRPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-32 h-32 rounded-xl border-2 border-gray-200 overflow-hidden relative bg-white p-2">
        {/* QR Code visual pattern */}
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Corner squares */}
          <rect x="5" y="5" width="28" height="28" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="6" />
          <rect x="12" y="12" width="14" height="14" rx="1" fill="#1a1a1a" />
          <rect x="67" y="5" width="28" height="28" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="6" />
          <rect x="74" y="12" width="14" height="14" rx="1" fill="#1a1a1a" />
          <rect x="5" y="67" width="28" height="28" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="6" />
          <rect x="12" y="74" width="14" height="14" rx="1" fill="#1a1a1a" />
          {/* Data modules */}
          {[40,45,50,55,60].map((x, i) => (
            <rect key={i} x={x} y="8" width="4" height="4" fill="#1a1a1a" opacity={i % 2 === 0 ? 1 : 0.4} />
          ))}
          {[40,45,50,55,60].map((y, i) => (
            <rect key={i} x="8" y={y} width="4" height="4" fill="#1a1a1a" opacity={i % 2 === 0 ? 1 : 0.4} />
          ))}
          {[40,50,60,70,80].map((x, i) => [40,50,60,70,80].map((y, j) => (
            <rect key={`${i}-${j}`} x={x} y={y} width="4" height="4" fill="#1a1a1a" opacity={(i + j) % 3 === 0 ? 1 : (i + j) % 2 === 0 ? 0.5 : 0} />
          )))}
        </svg>
      </div>
      <span className="text-xs text-gray-500 font-medium">{label}</span>
    </div>
  );
}

export function JoinModal({ club, onClose, onSuccess }: JoinModalProps) {
  const meta = MEMBERSHIP_META[club.membershipType];
  const [step, setStep] = useState<Step>("main");
  const [selectedPayment, setSelectedPayment] = useState<string>("tng");
  const [formData, setFormData] = useState({ name: "", studentId: "", faculty: "", reason: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Full name is required";
    if (!formData.studentId.trim()) errors.studentId = "Student ID is required";
    else if (!/^\d{7,10}$/.test(formData.studentId.trim())) errors.studentId = "Enter a valid Student ID";
    if (!formData.faculty.trim()) errors.faculty = "Faculty is required";
    if (!formData.reason.trim()) errors.reason = "Please share why you want to join";
    else if (formData.reason.trim().length < 20) errors.reason = "Please write at least 20 characters";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitApplication = () => {
    if (!validateForm()) return;
    setStep("submitting");
    setTimeout(() => {
      setStep("pending");
      onSuccess(club.id, "pending");
    }, 1500);
  };

  const handlePayNow = () => {
    setStep("submitting");
    setTimeout(() => {
      setStep("success");
      onSuccess(club.id, "joined");
    }, 1800);
  };

  const handleJoinOpen = () => {
    setStep("submitting");
    setTimeout(() => {
      setStep("success");
      onSuccess(club.id, "joined");
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
      onClick={handleBackdropClick}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        style={{ maxHeight: "90vh", overflowY: "auto" }}
        onClick={e => e.stopPropagation()}
      >
        {/* ===== OPEN MEMBERSHIP FLOW ===== */}
        {club.membershipType === "open" && step === "main" && (
          <>
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <div>
                <div className="text-xs font-semibold mb-1" style={{ color: meta.color }}>
                  {meta.badge} {meta.label}
                </div>
                <h2 className="text-lg font-bold text-gray-900">Join {club.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">You can join immediately — no approval needed.</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors shrink-0">
                <X size={16} />
              </button>
            </div>

            <div className="px-6 pb-2">
              <div className="p-4 rounded-2xl mb-5" style={{ background: meta.bg }}>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl">{club.logoEmoji}</span>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{club.name}</div>
                    <div className="text-xs text-gray-500">{club.memberCount.toLocaleString()} members</div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-5">Scan one of the QR codes below to join the club's communication group and get instant access to announcements, events, and members.</p>

              <div className="flex items-center justify-around gap-4 mb-6">
                <div className="flex flex-col items-center gap-2">
                  <QRPlaceholder label="WhatsApp Group" />
                  <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium flex items-center gap-1">
                    <MessageSquare size={10} /> WhatsApp
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <QRPlaceholder label="Telegram Channel" />
                  <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium flex items-center gap-1">
                    <Send size={10} /> Telegram
                  </span>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 flex gap-3">
              <Button variant="outline" className="flex-1 rounded-xl h-11 border-gray-200" onClick={onClose}>
                Close
              </Button>
              <Button
                className="flex-1 rounded-xl h-11 text-white font-semibold"
                style={{ background: "linear-gradient(135deg, #2F6BFF, #7C3AED)" }}
                onClick={handleJoinOpen}
              >
                Join Group ✓
              </Button>
            </div>
          </>
        )}

        {/* ===== APPLICATION FLOW ===== */}
        {club.membershipType === "application" && step === "main" && (
          <>
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <div>
                <div className="text-xs font-semibold mb-1" style={{ color: meta.color }}>
                  {meta.badge} {meta.label}
                </div>
                <h2 className="text-lg font-bold text-gray-900">Apply to {club.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">Submit your application for committee review.</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors shrink-0">
                <X size={16} />
              </button>
            </div>

            <div className="px-6 pb-6 space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Ahmad Izzat bin Haziq"
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors ${formErrors.name ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-gray-50 focus:bg-white"}`}
                />
                {formErrors.name && <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>}
              </div>

              {/* Student ID */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Student ID *</label>
                <input
                  type="text"
                  placeholder="e.g. 1221103456"
                  value={formData.studentId}
                  onChange={e => setFormData(p => ({ ...p, studentId: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors ${formErrors.studentId ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-gray-50 focus:bg-white"}`}
                />
                {formErrors.studentId && <p className="text-xs text-red-500 mt-1">{formErrors.studentId}</p>}
              </div>

              {/* Faculty */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Faculty *</label>
                <select
                  value={formData.faculty}
                  onChange={e => setFormData(p => ({ ...p, faculty: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors ${formErrors.faculty ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-gray-50 focus:bg-white"}`}
                >
                  <option value="">Select your faculty…</option>
                  <option>Faculty of Engineering (FOE)</option>
                  <option>Faculty of Computing & Informatics (FCI)</option>
                  <option>Faculty of Management (FOM)</option>
                  <option>Faculty of Creative Multimedia (FCM)</option>
                  <option>Faculty of Business (FOB)</option>
                  <option>Faculty of Law (FOL)</option>
                  <option>Faculty of Communication & Media (FCM)</option>
                </select>
                {formErrors.faculty && <p className="text-xs text-red-500 mt-1">{formErrors.faculty}</p>}
              </div>

              {/* Reason */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Why do you want to join? *</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your interest and what you hope to contribute…"
                  value={formData.reason}
                  onChange={e => setFormData(p => ({ ...p, reason: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors resize-none ${formErrors.reason ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-gray-50 focus:bg-white"}`}
                />
                {formErrors.reason && <p className="text-xs text-red-500 mt-1">{formErrors.reason}</p>}
                <p className="text-xs text-gray-400 mt-1">{formData.reason.length} characters</p>
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1 rounded-xl h-11 border-gray-200" onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 rounded-xl h-11 text-white font-semibold"
                  style={{ background: "linear-gradient(135deg, #D97706, #B45309)" }}
                  onClick={handleSubmitApplication}
                >
                  Submit Application
                </Button>
              </div>
            </div>
          </>
        )}

        {/* ===== PAID MEMBERSHIP FLOW ===== */}
        {club.membershipType === "paid" && step === "main" && (
          <>
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <div>
                <div className="text-xs font-semibold mb-1" style={{ color: meta.color }}>
                  {meta.badge} {meta.label}
                </div>
                <h2 className="text-lg font-bold text-gray-900">Pay & Join {club.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">Complete payment to activate your membership.</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors shrink-0">
                <X size={16} />
              </button>
            </div>

            <div className="px-6 pb-6 space-y-4">
              {/* Fee info */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-blue-50 border border-blue-100">
                <div>
                  <div className="text-xs text-blue-600 font-medium">Membership Fee</div>
                  <div className="text-xl font-bold text-blue-700">{club.membershipFee ?? "RM20 per Semester"}</div>
                </div>
                <div className="text-3xl">{club.logoEmoji}</div>
              </div>

              {/* Payment Method */}
              <div>
                <div className="text-xs font-semibold text-gray-700 mb-2">Select Payment Method</div>
                <div className="space-y-2">
                  {[
                    { id: "tng", label: "Touch 'n Go eWallet", emoji: "📱", desc: "Scan with TnG app" },
                    { id: "duitnow", label: "DuitNow QR", emoji: "🏧", desc: "Any Malaysian bank app" },
                    { id: "bank", label: "Online Banking", emoji: "🏦", desc: "FPX / IBG transfer" },
                  ].map(method => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors text-left ${selectedPayment === method.id ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-gray-50 hover:bg-gray-100"}`}
                    >
                      <span className="text-xl">{method.emoji}</span>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{method.label}</div>
                        <div className="text-xs text-gray-400">{method.desc}</div>
                      </div>
                      <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === method.id ? "border-blue-500" : "border-gray-300"}`}>
                        {selectedPayment === method.id && <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* QR Code placeholder */}
              <div className="flex flex-col items-center py-4">
                <QRPlaceholder label={`Scan to pay ${club.membershipFee ?? "RM20"}`} />
                <p className="text-xs text-gray-400 mt-2 text-center">Scan the QR code with your selected payment app</p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 rounded-xl h-11 border-gray-200" onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 rounded-xl h-11 text-white font-semibold"
                  style={{ background: "linear-gradient(135deg, #2563EB, #1E40AF)" }}
                  onClick={handlePayNow}
                >
                  Pay Now
                </Button>
              </div>
            </div>
          </>
        )}

        {/* ===== SUBMITTING STATE ===== */}
        {step === "submitting" && (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <Loader2 size={40} className="text-blue-500 animate-spin mb-4" />
            <div className="text-base font-semibold text-gray-800">
              {club.membershipType === "application" ? "Submitting your application…" :
               club.membershipType === "paid" ? "Processing payment…" :
               "Joining group…"}
            </div>
            <p className="text-sm text-gray-400 mt-1">Please wait a moment</p>
          </div>
        )}

        {/* ===== SUCCESS STATE ===== */}
        {step === "success" && (
          <div className="flex flex-col items-center text-center px-6 py-10">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "#ECFDF5" }}>
              <CheckCircle2 size={32} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              {club.membershipType === "paid" ? "Payment Successful!" : "Successfully Joined!"}
            </h2>
            <p className="text-sm text-gray-500 mb-2">
              {club.membershipType === "paid"
                ? `Welcome to ${club.name}. Your paid membership is now active.`
                : `You are now a member of ${club.name}!`}
            </p>
            <p className="text-xs text-gray-400 mb-6">The club has been added to your dashboard.</p>
            <div className="text-4xl mb-6">{club.logoEmoji}</div>
            <Button
              className="w-full rounded-xl h-11 text-white font-semibold"
              style={{ background: "linear-gradient(135deg, #2F6BFF, #7C3AED)" }}
              onClick={onClose}
            >
              Go to Dashboard
            </Button>
          </div>
        )}

        {/* ===== PENDING STATE ===== */}
        {step === "pending" && (
          <div className="flex flex-col items-center text-center px-6 py-10">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "#FFFBEB" }}>
              <Clock size={32} className="text-yellow-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Application Submitted!</h2>
            <p className="text-sm text-gray-500 mb-2">Your request is being reviewed by the club committee.</p>

            <div className="w-full p-4 rounded-2xl text-left mb-6" style={{ background: "#FFFBEB" }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-900">{club.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-200 text-yellow-800 font-medium">Pending Review</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock size={11} />
                Expected response time: <span className="font-semibold text-gray-700">3–5 business days</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 mb-6">You'll receive a notification once your application is reviewed. Check your dashboard for status updates.</p>

            <Button
              className="w-full rounded-xl h-11 text-white font-semibold"
              style={{ background: "linear-gradient(135deg, #2F6BFF, #7C3AED)" }}
              onClick={onClose}
            >
              View My Dashboard
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
