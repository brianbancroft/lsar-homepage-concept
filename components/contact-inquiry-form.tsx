"use client";

import { useActionState, useEffect, useRef } from "react";
import { ChevronDown, Plus } from "lucide-react";

import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inquirySubjects = [
	"I want to join",
	"I have a question",
	"I want to donate",
] as const;

type ContactInquiryFormProps = {
	className?: string;
};

const fieldClassName =
	"h-12 w-full rounded-[var(--radius-button)] border-[1.5px] border-zinc-900/92 bg-white px-4 text-base text-zinc-900 shadow-none outline-none transition placeholder:text-zinc-400 focus:border-[#0f4c9c] focus:ring-4 focus:ring-[#0f4c9c]/15";

const initialState: ContactFormState = { status: "idle" };

export function ContactInquiryForm({ className }: ContactInquiryFormProps) {
	const [state, formAction, isPending] = useActionState(
		submitContactForm,
		initialState,
	);
	const formRef = useRef<HTMLFormElement>(null);

	useEffect(() => {
		if (state.status === "success") {
			formRef.current?.reset();
		}
	}, [state.status]);

	return (
		<div className={cn("space-y-6", className)}>
			<div className="max-w-3xl space-y-2">
				<p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#0c2a6b]">
					Contact Us
				</p>
				<div className="press-card-shell inline-block max-w-full">
					<div className="press-card-face rounded-[var(--radius-surface)] border-red-300/80 bg-[#fff2e8] px-4 py-4 text-red-900 sm:px-5">
						<div className="flex items-center gap-3">
							<div className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-red-600 text-white">
								<Plus className="size-4" aria-hidden />
							</div>
							<p className="text-sm leading-relaxed text-red-900/75">
								For non-emergency help only. If someone is lost, hurt, or in
								immediate danger, call 911.
							</p>
						</div>
					</div>
				</div>
			</div>

			{state.status === "success" && (
				<div className="rounded-[var(--radius-button)] border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-800">
					Your message has been sent. We&apos;ll be in touch soon.
				</div>
			)}

			{state.status === "error" && (
				<div className="rounded-[var(--radius-button)] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
					{state.message}
				</div>
			)}

			<form ref={formRef} action={formAction} className="grid gap-5">
				<div className="grid gap-5 md:grid-cols-2">
					<div className="grid gap-2">
						<label
							htmlFor="contact-subject"
							className="text-sm font-medium text-zinc-900"
						>
							Subject
						</label>
						<div className="relative w-full">
							<select
								id="contact-subject"
								name="subject"
								defaultValue={inquirySubjects[0]}
								className={cn(
									fieldClassName,
									"appearance-none pr-14 leading-none",
								)}
							>
								{inquirySubjects.map((subject) => (
									<option key={subject} value={subject}>
										{subject}
									</option>
								))}
							</select>
							<ChevronDown
								className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-zinc-700"
								aria-hidden
							/>
						</div>
					</div>

					<div className="grid gap-2">
						<label
							htmlFor="contact-email"
							className="text-sm font-medium text-zinc-900"
						>
							Email <span className="text-red-600">*</span>
						</label>
						<input
							id="contact-email"
							name="email"
							type="email"
							required
							placeholder="you@example.com"
							className={fieldClassName}
						/>
					</div>
				</div>

				<div className="grid gap-2">
					<label
						htmlFor="contact-message"
						className="text-sm font-medium text-zinc-900"
					>
						Message
					</label>
					<textarea
						id="contact-message"
						name="message"
						rows={6}
						placeholder="Tell us a little about what you need."
						className="min-h-36 w-full rounded-[var(--radius-button)] border-[1.5px] border-zinc-900/92 bg-white px-4 py-3 text-base text-zinc-900 shadow-none outline-none transition placeholder:text-zinc-400 focus:border-[#0f4c9c] focus:ring-4 focus:ring-[#0f4c9c]/15"
					/>
				</div>

				<div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] md:items-end">
					<div className="grid gap-2">
						<label
							htmlFor="contact-phone"
							className="text-sm font-medium text-zinc-900"
						>
							Phone <span className="text-zinc-400">(optional)</span>
						</label>
						<input
							id="contact-phone"
							name="phone"
							type="tel"
							placeholder="(250) 555-0123"
							className={fieldClassName}
						/>
					</div>

					<div className="press-button-shell w-full md:w-auto md:justify-self-end">
						<button
							type="submit"
							disabled={isPending}
							className={cn(
								buttonVariants({ size: "lg" }),
								"press-button h-12 w-full rounded-[var(--radius-button)] px-6 !bg-[#0f4c9c] !text-white hover:!bg-[#0f4c9c] hover:!text-white md:w-auto disabled:opacity-60",
							)}
						>
							{isPending ? "Sending…" : "Send inquiry"}
						</button>
					</div>
				</div>
			</form>
		</div>
	);
}
