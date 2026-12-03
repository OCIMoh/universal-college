export type PersonaKey = "students" | "alumni" | "teachers" | "employers";
export type RatingValue = "Excellent" | "Good" | "Average" | "Poor";

export interface FeedbackRatingItem {
  question: string;
  rating: RatingValue | "Not answered";
}

export interface FeedbackSubmission {
  personaKey: PersonaKey;
  personaLabel: string;
  name: string;
  date: string;
  academicSession: string;
  // Student-specific fields
  rollNumber?: string;
  programme?: string;
  department?: string;
  semester?: string;
  // Evaluation ratings
  ratings: FeedbackRatingItem[];
  // Honeypot for spam bots
  botcheck?: string;
}

export interface FeedbackResult {
  success: boolean;
  message?: string;
}

/**
 * Go-style Interface / Strategy Pattern for submitting feedback
 * Decouples the UI from whether we use Web3Forms, PHP on Hostinger, or Google Sheets.
 */
export interface IFeedbackService {
  submit(data: FeedbackSubmission): Promise<FeedbackResult>;
}

/**
 * Web3Forms Implementation
 * Client-side submission with high deliverability, no backend server required.
 */
export class Web3FormsService implements IFeedbackService {
  async submit(data: FeedbackSubmission): Promise<FeedbackResult> {
    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "2b8f7732-96c8-433f-b72a-5415d2f3090e";

    const payload: Record<string, string> = {
      access_key: accessKey,
      subject: `Curriculum Feedback (${data.personaLabel}): ${data.name || "Anonymous"} - Universal College`,
      from_name: "Universal College Website",
      botcheck: data.botcheck || "",
      "Stakeholder Category": data.personaLabel,
      "Academic Session": data.academicSession,
      Date: data.date,
      "Full Name": data.name,
    };

    if (data.personaKey === "students") {
      if (data.rollNumber) payload["Roll Number"] = data.rollNumber;
      if (data.programme) payload["Programme / Degree"] = data.programme;
      if (data.department) payload["Department"] = data.department;
      if (data.semester) payload["Semester / Class"] = data.semester;
    }

    data.ratings.forEach((item, idx) => {
      payload[`Q${idx + 1}. ${item.question}`] = item.rating;
    });

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    return {
      success: response.ok && Boolean(result.success),
      message: result.message,
    };
  }
}

/**
 * PHP Mailer Implementation (Hostinger Native)
 * Submits to Hostinger Apache's /api/feedback.php via standard HTTP POST.
 */
export class PhpMailerService implements IFeedbackService {
  async submit(data: FeedbackSubmission): Promise<FeedbackResult> {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || "";
    const endpoint = process.env.NEXT_PUBLIC_PHP_FEEDBACK_ENDPOINT || `${apiBase}/api/feedback.php`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result?.success) {
      return { success: true, message: result.message };
    }

    return {
      success: false,
      message:
        result?.message ||
        `Server returned HTTP ${response.status} when contacting PHP endpoint (/api/feedback.php).`,
    };
  }
}

/**
 * Factory: Returns the active FeedbackService based on NEXT_PUBLIC_FEEDBACK_PROVIDER.
 * Defaults to 'web3forms'. Set NEXT_PUBLIC_FEEDBACK_PROVIDER=php to switch to PHP.
 */
export function getFeedbackService(): IFeedbackService {
  const provider = (process.env.NEXT_PUBLIC_FEEDBACK_PROVIDER || "web3forms").toLowerCase();
  if (provider === "php") {
    return new PhpMailerService();
  }
  return new Web3FormsService();
}
