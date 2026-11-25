"use client";

import { useState } from "react";
import { getFeedbackService, FeedbackSubmission } from "@/lib/feedbackService";

type PersonaKey = "students" | "alumni" | "teachers" | "employers";
type RatingValue = "Excellent" | "Good" | "Average" | "Poor";

const RATINGS: RatingValue[] = ["Excellent", "Good", "Average", "Poor"];

const STUDENT_PARAMETERS = [
  "Curriculum is well-structured.",
  "Curriculum is relevant to the course objectives.",
  "Course content is up to date.",
  "Curriculum covers sufficient theoretical knowledge.",
  "Practical knowledge is adequately included.",
  "Curriculum helps develop problem-solving skills.",
  "Syllabus is completed within the prescribed time.",
  "Curriculum is useful for employment and career development.",
  "Teaching-learning methods are effective.",
  "Overall satisfaction with the curriculum.",
];

const STAKEHOLDER_PARAMETERS = [
  "Relevance of the curriculum to your current profession.",
  "Quality of theoretical knowledge provided in the curriculum.",
  "Practical and hands-on learning opportunities offered.",
  "Development of problem-solving and analytical skills.",
  "Enhancement of communication and interpersonal skills.",
  "Integration of modern technologies and current trends.",
  "Support for employability and career readiness.",
  "Opportunities for internships, projects and field exposure.",
  "Balance between theory and practical components.",
  "Contribution of the curriculum to personality development.",
  "Effectiveness of assessment and evaluation methods.",
  "Flexibility of the curriculum to meet industry needs.",
  "Support for higher education and professional growth.",
  "Overall learning experience during the course/program.",
  "Overall effectiveness of the curriculum.",
];

interface PersonaMeta {
  key: PersonaKey;
  label: string;
  icon: string;
  title: string;
  subtitle: string;
  parameters: string[];
}

const PERSONAS: PersonaMeta[] = [
  {
    key: "students",
    label: "Students",
    icon: "🎓",
    title: "Feedback Performa From Student",
    subtitle: "To be filled in by current students evaluating their curriculum and learning environment.",
    parameters: STUDENT_PARAMETERS,
  },
  {
    key: "alumni",
    label: "Alumni",
    icon: "🏛️",
    title: "Feedback Performa From Alumni",
    subtitle: "To be filled in by alumni reflecting on how the curriculum shaped their career readiness.",
    parameters: STAKEHOLDER_PARAMETERS,
  },
  {
    key: "teachers",
    label: "Teachers",
    icon: "📚",
    title: "Feedback Performa From Teachers",
    subtitle: "To be filled in by faculty members on academic depth, flexibility, and student outcomes.",
    parameters: STAKEHOLDER_PARAMETERS,
  },
  {
    key: "employers",
    label: "Employers",
    icon: "💼",
    title: "Feedback Performa From Employers",
    subtitle: "To be filled in by recruiters and industry partners assessing graduate skills and curriculum alignment.",
    parameters: STAKEHOLDER_PARAMETERS,
  },
];

export default function Performa() {
  const [activePersona, setActivePersona] = useState<PersonaKey>("students");
  const [ratings, setRatings] = useState<Record<string, RatingValue>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form input fields
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    courseClass: "",
    semester: "",
    academicSession: "2025–26",
    rollNumber: "",
    programme: "",
    date: new Date().toISOString().split("T")[0],
  });

  const currentPersona = PERSONAS.find((p) => p.key === activePersona) || PERSONAS[0];

  const handleRatingChange = (paramIndex: number, rating: RatingValue) => {
    const key = `${activePersona}-${paramIndex}`;
    setRatings((prev) => ({ ...prev, [key]: rating }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const submission: FeedbackSubmission = {
      personaKey: activePersona,
      personaLabel: currentPersona.label,
      name: formData.name,
      date: formData.date,
      academicSession: formData.academicSession,
      rollNumber: activePersona === "students" ? formData.rollNumber : undefined,
      programme: activePersona === "students" ? formData.programme : undefined,
      department: activePersona === "students" ? formData.department : undefined,
      semester: activePersona === "students" ? formData.semester : undefined,
      ratings: currentPersona.parameters.map((param, idx) => ({
        question: param,
        rating: ratings[`${activePersona}-${idx}`] || "Not answered",
      })),
    };

    try {
      const feedbackService = getFeedbackService();
      const result = await feedbackService.submit(submission);

      if (result.success) {
        setIsSubmitted(true);
      } else {
        setSubmitError(
          result.message || "Failed to submit feedback. Please check your connection and try again."
        );
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "A network error occurred. Please check your internet connection.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmitError(null);
    setRatings({});
  };

  return (
    <section id="feedback-proforma" className="relative w-full py-16 md:py-24 bg-[#fbfbf9] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/5 border border-emerald-900/15 text-emerald-900 font-mono text-xs uppercase tracking-widest mb-3 rounded-full">
            <span>Quality Assurance & Stakeholder Evaluation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-neutral-900 tracking-tight">
            Curriculum Feedback Proforma
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 font-sans mt-3">
            In compliance with academic standards and continuous quality improvement, Universal College invites structured feedback from students, alumni, faculty, and industry employers.
          </p>
        </div>

        {/* 4 Interactive Persona Toggles */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-neutral-200/80 rounded-2xl border border-black/10 backdrop-blur-md shadow-inner gap-1.5 flex-wrap justify-center">
            {PERSONAS.map((item) => {
              const isSelected = activePersona === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActivePersona(item.key);
                    setIsSubmitted(false);
                    setSubmitError(null);
                  }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium transition-all duration-300 ${
                    isSelected
                      ? "bg-neutral-900 text-white shadow-md border border-neutral-800 scale-100"
                      : "text-neutral-600 hover:text-neutral-900 hover:bg-white/60"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Feedback Form Card */}
        <div className="bg-white rounded-3xl border border-black/10 shadow-sm p-6 sm:p-10 md:p-12 max-w-5xl mx-auto">
          {/* Header of the Active Proforma */}
          <div className="pb-6 mb-8 border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{currentPersona.icon}</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900">
                  {currentPersona.title}
                </h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-neutral-500 mt-1">
                {currentPersona.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 w-fit">
              <span>Session: 2025–26</span>
            </div>
          </div>

          {isSubmitted ? (
            <div className="py-16 text-center animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-3xl mx-auto mb-4">
                ✓
              </div>
              <h4 className="font-serif text-2xl sm:text-3xl text-neutral-900">
                Thank you for your valuable feedback!
              </h4>
              <p className="font-sans text-xs sm:text-sm text-neutral-600 max-w-md mx-auto mt-2">
                Your evaluation for <strong>{currentPersona.label}</strong> has been successfully recorded. Our Internal Quality Assurance Cell (IQAC) will review your responses.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 px-6 py-2.5 rounded-full bg-neutral-900 text-white font-mono text-xs hover:bg-neutral-800 transition-colors shadow-sm"
              >
                Submit Another Feedback Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Section A: Respondent Identification */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded">
                    Section A
                  </span>
                  <h4 className="font-serif text-lg text-neutral-900">
                    {activePersona === "students"
                      ? "Student Information"
                      : activePersona === "alumni"
                      ? "Alumni Information"
                      : activePersona === "teachers"
                      ? "Teacher Information"
                      : "Employer Information"}
                  </h4>
                </div>

                {activePersona === "students" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        1. Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="e.g. Gurpreet Singh"
                        className="w-full px-3.5 py-2 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        2. Roll Number *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.rollNumber}
                        onChange={(e) => handleInputChange("rollNumber", e.target.value)}
                        placeholder="e.g. 240182"
                        className="w-full px-3.5 py-2 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        3. Programme / Degree *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.programme}
                        onChange={(e) => handleInputChange("programme", e.target.value)}
                        placeholder="e.g. B.Sc Agriculture / BCA"
                        className="w-full px-3.5 py-2 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        Department
                      </label>
                      <input
                        type="text"
                        value={formData.department}
                        onChange={(e) => handleInputChange("department", e.target.value)}
                        placeholder="e.g. Computer Science / Humanities"
                        className="w-full px-3.5 py-2 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        Semester / Class
                      </label>
                      <input
                        type="text"
                        value={formData.semester}
                        onChange={(e) => handleInputChange("semester", e.target.value)}
                        placeholder="e.g. Semester IV"
                        className="w-full px-3.5 py-2 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        Submission Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange("date", e.target.value)}
                        className="w-full px-3.5 py-2 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        {activePersona === "alumni"
                          ? "Name of Alumni *"
                          : activePersona === "teachers"
                          ? "Name of Teacher *"
                          : "Name of Employer / Organization *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder={
                          activePersona === "alumni"
                            ? "e.g. Harleen Kaur"
                            : activePersona === "teachers"
                            ? "e.g. Dr. Rajesh Sharma"
                            : "e.g. HDFC Bank Ltd. / Tech Corp"
                        }
                        className="w-full px-3.5 py-2.5 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 mb-1">
                        Date *
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange("date", e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-neutral-50 border border-black/15 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Section B: Curriculum Evaluation Parameters */}
              <div className="space-y-4 pt-4 border-t border-black/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded">
                      Section B
                    </span>
                    <h4 className="font-serif text-lg text-neutral-900">
                      Curriculum Feedback Questions
                    </h4>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-500 italic">
                    Please select (✓) the appropriate option for each parameter.
                  </span>
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto rounded-2xl border border-black/10">
                  <table className="w-full text-left text-xs font-sans">
                    <thead className="bg-neutral-100/80 font-mono text-[11px] uppercase tracking-wider text-neutral-700 border-b border-black/10">
                      <tr>
                        <th className="py-3 px-4 w-12 text-center">#</th>
                        <th className="py-3 px-4">Feedback Parameters</th>
                        {RATINGS.map((r) => (
                          <th key={r} className="py-3 px-3 w-24 text-center">
                            {r}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {currentPersona.parameters.map((param, idx) => {
                        const selectedVal = ratings[`${activePersona}-${idx}`];
                        return (
                          <tr key={idx} className="hover:bg-neutral-50/70 transition-colors">
                            <td className="py-3.5 px-4 font-mono text-neutral-400 text-center">
                              {idx + 1}
                            </td>
                            <td className="py-3.5 px-4 text-neutral-900 font-medium leading-relaxed">
                              {param}
                            </td>
                            {RATINGS.map((rating) => {
                              const isChecked = selectedVal === rating;
                              return (
                                <td key={rating} className="py-3.5 px-3 text-center">
                                  <label className="inline-flex items-center justify-center cursor-pointer p-1">
                                    <input
                                      type="radio"
                                      name={`rating-${activePersona}-${idx}`}
                                      value={rating}
                                      checked={isChecked}
                                      onChange={() => handleRatingChange(idx, rating)}
                                      className="sr-only"
                                    />
                                    <span
                                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                                        isChecked
                                          ? "bg-emerald-700 border-emerald-800 text-white shadow-sm"
                                          : "border-neutral-300 hover:border-black bg-white"
                                      }`}
                                    >
                                      {isChecked && <span className="text-[10px]">✓</span>}
                                    </span>
                                  </label>
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card / Touch View */}
                <div className="md:hidden space-y-3">
                  {currentPersona.parameters.map((param, idx) => {
                    const selectedVal = ratings[`${activePersona}-${idx}`];
                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-neutral-50/70 border border-black/10 space-y-2.5"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold text-neutral-400 pt-0.5">
                            {idx + 1}.
                          </span>
                          <p className="text-xs font-medium text-neutral-900 leading-snug">
                            {param}
                          </p>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5 pt-1">
                          {RATINGS.map((rating) => {
                            const isChecked = selectedVal === rating;
                            return (
                              <button
                                key={rating}
                                type="button"
                                onClick={() => handleRatingChange(idx, rating)}
                                className={`py-1.5 px-2 rounded-xl text-[11px] font-mono font-medium transition-all text-center border ${
                                  isChecked
                                    ? "bg-neutral-900 text-white border-neutral-900 shadow-sm"
                                    : "bg-white text-neutral-600 border-black/10 hover:border-black/30"
                                }`}
                              >
                                {rating}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Error Message Display */}
              {submitError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-mono flex items-center justify-between animate-in fade-in">
                  <div className="flex items-center gap-2">
                    <span className="text-base">⚠️</span>
                    <span>{submitError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitError(null)}
                    className="text-red-500 hover:text-red-800 text-sm font-bold px-2 py-1"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Form Action Buttons */}
              <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-serif italic text-xs text-neutral-500">
                  Direct submission to the IQAC academic review desk.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setRatings({})}
                    className="px-5 py-2.5 rounded-full bg-white text-neutral-600 border border-black/15 font-mono text-xs hover:bg-neutral-100 transition-colors disabled:opacity-50"
                  >
                    Clear Answers
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-2.5 rounded-full bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-mono text-xs font-semibold shadow-md transition-all hover:scale-105 inline-flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-1.5 h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Submitting Feedback...</span>
                      </>
                    ) : (
                      <span>Submit Proforma →</span>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
