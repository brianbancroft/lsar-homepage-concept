"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const TO_EMAIL = "info@ladysmithsearchandrescue.com";

const devLog =
	process.env.NODE_ENV === "development"
		? (...args: unknown[]) => console.log(...args)
		: () => {};

export type ContactFormState = {
	status: "idle" | "success" | "error";
	message?: string;
};

export async function submitContactForm(
	_prevState: ContactFormState,
	formData: FormData,
): Promise<ContactFormState> {
	const subject = formData.get("subject") as string;
	const email = formData.get("email") as string;
	const message = formData.get("message") as string;
	const phone = formData.get("phone") as string | null;

	devLog("[contact] action invoked", {
		subject,
		email,
		hasMessage: !!message,
		hasPhone: !!phone,
	});
	devLog("[contact] RESEND_API_KEY:", process.env.RESEND_API_KEY);

	if (!email || !subject) {
		devLog("[contact] validation failed — missing email or subject");
		return { status: "error", message: "Email and subject are required." };
	}

	const bodyLines = [
		`Subject: ${subject}`,
		`From: ${email}`,
		phone ? `Phone: ${phone}` : null,
		"",
		message || "(no message provided)",
	].filter((line) => line !== null);

	try {
		devLog("[contact] calling resend.emails.send...");
		const result = await resend.emails.send({
			from: "LSAR Website <noreply@ladysmithsearchandrescue.com>",
			to: TO_EMAIL,
			replyTo: email,
			subject: `[WEBSITE INQUIRY] ${subject}`,
			text: bodyLines.join("\n"),
		});
		devLog("[contact] resend result:", JSON.stringify(result));

		if (result.error) {
			console.error("[contact] Resend error:", result.error);
			return {
				status: "error",
				message:
					"Failed to send. Please reach out to info@ladysmithsearchandrescue.com directly by email.",
			};
		}

		return { status: "success" };
	} catch (err) {
		console.error("[contact] Resend error:", err);
		return {
			status: "error",
			message:
				"Failed to send. Please reach out to info@ladysmithsearchandrescue.com directly by email.",
		};
	}
}
