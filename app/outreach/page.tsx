import Link from "next/link";
import {
	BookOpen,
	CalendarCheck,
	Map,
	Megaphone,
	School,
	TreePine,
	Users,
	UserCheck,
} from "lucide-react";

import { ContactFormSection } from "@/components/contact-form-section";
import { buttonVariants } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const flatPanelClass =
	"rounded-[var(--radius-surface)] border-[1.5px] border-zinc-900/92 bg-white shadow-none";

const threeTs = [
	{
		letter: "T",
		icon: Map,
		title: "Trip Planning",
		tagline: "Know before you go.",
		description:
			"Check conditions, know the terrain, pack the right gear. A good plan is the difference between an adventure and an emergency. We teach you how to read weather, assess risk, and prepare for the unexpected.",
		tips: [
			"Check BC Parks or AllTrails for trail conditions",
			"Know the signs of hypothermia — and how to prevent it",
			"Carry the ten essentials, always",
			"Know how long you actually have before dark",
		],
	},
	{
		letter: "T",
		icon: BookOpen,
		title: "Training",
		tagline: "Skills you hope you never need.",
		description:
			"Navigation, first aid, survival basics. We run free public education sessions and can come to your group, club, or school. The more people know, the fewer calls we get — and that's a good thing.",
		tips: [
			"Take a wilderness first aid course",
			"Learn to use a map and compass, not just a phone",
			"Practice navigation in familiar terrain first",
			"A GPS is backup, not a replacement for skills",
		],
	},
	{
		letter: "T",
		icon: UserCheck,
		title: "Tell a Friend",
		tagline: "Someone should always know.",
		description:
			"Leave a trip plan with someone you trust. Where you're going, when you'll be back, and what to do if you're not. This single habit dramatically speeds up search response when something goes wrong.",
		tips: [
			"Tell someone your trailhead, route, and return time",
			'Give them a clear trigger: "if I\'m not back by 8 PM, call 911"',
			"Use a paper trip plan — don't rely on a text",
			"Check in when you're out, not just when you're late",
		],
	},
] as const;

const programs = [
	{
		icon: School,
		title: "School Presentations",
		description:
			"Age-appropriate sessions on outdoor safety, decision-making in the backcountry, and what SAR actually is. We bring the gear, the stories, and the realism.",
	},
	{
		icon: Users,
		title: "Community Group Talks",
		description:
			"Hiking clubs, Scouts, community centres — if your group spends time outdoors, we'll come to you. 45 minutes, no cost, no fluff.",
	},
	{
		icon: TreePine,
		title: "Recreation Organization Partnerships",
		description:
			"We work with trail associations, paddling clubs, and recreation societies to embed safety messaging at the source — before people head out.",
	},
	{
		icon: Megaphone,
		title: "Public Events & Booths",
		description:
			"Find us at Ladysmith community events. Stop by, ask questions, pick up trip plan cards. Prevention is a conversation.",
	},
] as const;

const partners = [
	"BC Search and Rescue Association (BCSARA)",
	"AdventureSmart Canada",
	"BC Parks",
	"Cowichan Valley Regional District",
	"Ladysmith Schools",
	"Local hiking and paddling clubs",
] as const;

export const metadata = {
	title: "Outreach & AdventureSmart | Ladysmith Search and Rescue",
	description:
		"LSAR delivers AdventureSmart education across Vancouver Island. Free public talks, school visits, and trip planning resources — because the best rescue is the one we never have to do.",
};

export default function OutreachPage() {
	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(167,212,172,0.38),transparent_45%),linear-gradient(180deg,#f7fbf7_0%,#edf4ee_100%)] text-zinc-900">
			<main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
				{/* Hero */}
				<section className="overflow-hidden rounded-[var(--radius-surface)] border-[1.5px] border-zinc-900/92 bg-white/85 p-7 backdrop-blur-sm sm:p-10">
					<p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
						Outreach &amp; AdventureSmart
					</p>
					<h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl">
						The best rescue is the one we never do.
					</h1>
					<div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-zinc-700">
						<p>
							LSAR is a proud AdventureSmart delivery partner. We bring free
							outdoor safety education to schools, community groups, and
							recreation organizations across the Ladysmith area.
						</p>
						<p>
							AdventureSmart is built around three habits that prevent most
							backcountry emergencies. We teach them, we live them, and
							we&apos;ll bring them to your group — at no cost.
						</p>
					</div>
					<div className="mt-7 flex flex-wrap gap-3">
						<div className="press-button-shell">
							<a
								href="mailto:info@ladysmithsearchandrescue.com?subject=Outreach%20Request"
								className={cn(
									buttonVariants({ size: "lg" }),
									"bevel-button rounded-[var(--radius-button)] px-7 py-6 text-base font-semibold !text-white hover:!text-white",
								)}
								data-bevel="primary"
							>
								Request a presentation
							</a>
						</div>
						<div className="press-button-shell">
							<Link
								href="/about"
								className={cn(
									buttonVariants({ variant: "outline", size: "lg" }),
									"bevel-button rounded-[var(--radius-button)] border-zinc-900/92 px-7 py-6 text-base font-semibold text-zinc-900 hover:text-zinc-900",
								)}
								data-bevel="neutral"
							>
								About LSAR
							</Link>
						</div>
					</div>
				</section>

				{/* The Three T's */}
				<section className="mt-12">
					<div className="mb-6">
						<h2 className="text-3xl font-bold tracking-tight text-zinc-900">
							The Three T&apos;s
						</h2>
						<p className="mt-2 text-lg text-zinc-600">
							Three habits. Most emergencies trace back to skipping at least
							one.
						</p>
					</div>

					<div className="grid gap-5 lg:grid-cols-3">
						{threeTs.map((t, i) => {
							const Icon = t.icon;
							return (
								<div key={i} className="press-card-shell">
									<Card className="press-card-face rounded-[var(--radius-surface)] bg-white text-zinc-900">
										<CardHeader className="pb-3">
											<div className="flex items-start gap-4">
												<div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-zinc-900 text-white">
													<Icon className="size-6" aria-hidden />
												</div>
												<div>
													<p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
														AdventureSmart
													</p>
													<CardTitle className="text-2xl leading-tight">
														{t.title}
													</CardTitle>
													<CardDescription className="mt-0.5 font-medium italic text-zinc-500">
														{t.tagline}
													</CardDescription>
												</div>
											</div>
										</CardHeader>
										<CardContent className="space-y-4">
											<p className="text-sm leading-relaxed text-zinc-700">
												{t.description}
											</p>
											<ul className="space-y-1.5">
												{t.tips.map((tip, j) => (
													<li
														key={j}
														className="flex items-start gap-2 text-sm text-zinc-700"
													>
														<span
															className="mt-1.5 size-1.5 shrink-0 rounded-full bg-zinc-400"
															aria-hidden
														/>
														{tip}
													</li>
												))}
											</ul>
										</CardContent>
									</Card>
								</div>
							);
						})}
					</div>
				</section>

				{/* What we offer */}
				<section className="mt-12">
					<div className="mb-6">
						<h2 className="text-3xl font-bold tracking-tight text-zinc-900">
							What we offer
						</h2>
						<p className="mt-2 text-lg text-zinc-600">
							Free. No strings. Just education.
						</p>
					</div>

					<div className="grid gap-4 sm:grid-cols-2">
						{programs.map((program) => {
							const Icon = program.icon;
							return (
								<Card key={program.title} className={flatPanelClass}>
									<CardHeader className="pb-3">
										<div className="mb-2 inline-flex size-10 items-center justify-center rounded-full bg-zinc-900 text-white">
											<Icon className="size-5" aria-hidden />
										</div>
										<CardTitle className="text-xl">{program.title}</CardTitle>
									</CardHeader>
									<CardContent>
										<p className="text-sm leading-relaxed text-zinc-700">
											{program.description}
										</p>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</section>

				{/* Trip Plan CTA — whimsy panel */}
				<section className="mt-12">
					<div className="rounded-[var(--radius-surface)] border-2 border-emerald-700/30 bg-emerald-50/70 p-7 sm:p-10">
						<div className="flex items-start gap-5">
							<div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-emerald-800/40 bg-emerald-700 text-white">
								<CalendarCheck className="size-6" aria-hidden />
							</div>
							<div>
								<h2 className="text-2xl font-bold text-emerald-950">
									Leave a trip plan. Every single time.
								</h2>
								<p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-900">
									It takes five minutes. Write down where you&apos;re going,
									what trail, when you&apos;ll be back, and what vehicle
									you&apos;re in. Leave it with someone who will actually call
									911 if you&apos;re overdue. This one habit is the single most
									useful thing any backcountry user can do.
								</p>
								<p className="mt-3 text-sm font-semibold text-emerald-900">
									No app required. A sticky note works.
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Partners */}
				<section className="mt-12">
					<Card className={flatPanelClass}>
						<CardHeader>
							<CardTitle className="text-2xl">Who we work with</CardTitle>
							<CardDescription>
								Community partners who help us get the message out.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<ul className="grid gap-2 sm:grid-cols-2">
								{partners.map((partner) => (
									<li
										key={partner}
										className="flex items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800"
									>
										<span
											className="size-2 shrink-0 rounded-full bg-emerald-500"
											aria-hidden
										/>
										{partner}
									</li>
								))}
							</ul>
						</CardContent>
					</Card>
				</section>

				{/* Contact form */}
				<section className="mt-12">
					<div className="mb-6">
						<h2 className="text-3xl font-bold tracking-tight text-zinc-900">
							Book a presentation or ask a question
						</h2>
						<p className="mt-2 text-lg text-zinc-600">
							Want us at your school, club, or event? Send us a message.
							We&apos;ll make it happen.
						</p>
					</div>
					<ContactFormSection />
				</section>
			</main>
		</div>
	);
}
