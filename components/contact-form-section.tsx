import { Card, CardContent } from "@/components/ui/card";

import { ContactInquiryForm } from "@/components/contact-inquiry-form";

type ContactFormSectionProps = {
	className?: string;
};

export function ContactFormSection({
	className,
}: ContactFormSectionProps) {
	return (
		<Card
			className={[
				"rounded-[var(--radius-surface)] border-[1.5px] border-zinc-900/92 bg-white shadow-none",
				className,
			]
				.filter(Boolean)
				.join(" ")}
		>
			<CardContent className="pt-6">
				<ContactInquiryForm />
			</CardContent>
		</Card>
	);
}
