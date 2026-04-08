import Link from "next/link";
import {
	Anchor,
	ArrowRight,
	ClipboardList,
	Footprints,
	Heart,
	PackageOpen,
	Search,
	Waves,
} from "lucide-react";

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

const operationalPaths = [
	{
		id: "ground-search",
		icon: Search,
		name: "Ground Search",
		whatItIs:
			"You're in the field. Grid searches, hasty teams, containment lines. This is where most members start and many stay.",
		whatItTakes:
			"GSAR certification (75 hrs). Physical fitness. Willingness to be out in terrible weather at terrible hours.",
		color: "bg-primary/10 border-primary/30",
		iconColor: "bg-primary",
	},
	{
		id: "rope-rescue",
		icon: Anchor,
		name: "Rope Rescue",
		whatItIs:
			"Technical vertical rescue. You're on the cliff, in the harness, managing the systems.",
		whatItTakes:
			"GSAR + Rope Rescue Tech certification. Comfort with heights. Extra training sessions.",
		color: "bg-primary/10 border-primary/30",
		iconColor: "bg-primary",
	},
	{
		id: "swiftwater",
		icon: Waves,
		name: "Swiftwater",
		whatItIs: "River and flood response. Moving water, moving fast.",
		whatItTakes:
			"GSAR + Swiftwater Rescue Tech. Strong swimming. Specialized gear training.",
		color: "bg-primary/10 border-primary/30",
		iconColor: "bg-primary",
	},
	{
		id: "tracking",
		icon: Footprints,
		name: "Tracking",
		whatItIs:
			"Reading sign. Following trails that aren't trails. The quiet, detail-obsessed discipline.",
		whatItTakes: "GSAR + tracking courses. Patience. A good eye.",
		color: "bg-warning/20 border-warning/40",
		iconColor: "bg-warning text-warning-foreground",
	},
] as const;

const supportPaths = [
	{
		id: "logistics",
		icon: PackageOpen,
		name: "Team Logistics",
		whatItIs:
			"Managing base camp, supplies, communications. The operation doesn't run without you.",
	},
	{
		id: "fundraising",
		icon: Heart,
		name: "Fundraising & Events",
		whatItIs:
			"Keeping the lights on. Grant writing, community events, donor relations.",
	},
	{
		id: "admin",
		icon: ClipboardList,
		name: "Admin & Operations",
		whatItIs:
			"Paperwork, compliance, scheduling, the unsexy work that makes the team legal and functional.",
	},
] as const;

const timeline = [
	{
		step: 1,
		title: "Apply",
		description: "Applications open periodically. Email us.",
	},
	{
		step: 2,
		title: "GSAR Course",
		description:
			"75 hours. Navigation, survival, radio comms, rope basics, tracking, search techniques.",
	},
	{
		step: 3,
		title: "Probation",
		description:
			"Minimum 6 months. You train with the team, respond to tasks, and senior members evaluate you.",
	},
	{
		step: 4,
		title: "Full Member",
		description:
			"You're in. Pick your specializations. Keep training. Show up when the pager goes off.",
	},
] as const;

export default function JoinPage() {
	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(196,221,234,0.45),transparent_45%),linear-gradient(180deg,#f8fafc_0%,#eef3f7_100%)] text-zinc-900">
			<main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
				{/* Hero Section */}
				<section className={cn(flatPanelClass, "overflow-hidden p-7 sm:p-10")}>
					<p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
						Join Ladysmith Search and Rescue
					</p>
					<h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl">
						Pick your path.
					</h1>
					<div className="mt-5 max-w-2xl space-y-4 text-pretty leading-relaxed text-zinc-700">
						<p>
							We take new members periodically (not year-round). You don&apos;t need
							to be a wilderness expert. You need to be reliable, fit enough,
							and willing to learn.
						</p>
						<p>
							Everyone starts with the same 75-hour GSAR course. After that, you
							specialize.
						</p>
					</div>
					<div className="mt-7 flex flex-wrap items-center gap-3">
						<div className="press-button-shell">
							<a
								href="mailto:lsar@ladysmithsearchandrescue.com"
								className={cn(
									buttonVariants({ size: "lg" }),
								"bevel-button rounded-[var(--radius-button)] px-7 py-6 text-base font-semibold !text-white hover:!text-white",
								)}
								data-bevel="primary"
							>
								Email to Apply
							</a>
						</div>
						<div className="press-button-shell">
							<Link
								href="/"
								className={cn(
									buttonVariants({ variant: "outline", size: "lg" }),
								"bevel-button rounded-[var(--radius-button)] border-zinc-900/92 px-7 py-6 text-base font-semibold text-zinc-900 hover:text-zinc-900",
								)}
								data-bevel="neutral"
							>
								Back to Home
							</Link>
						</div>
					</div>
				</section>

				{/* Operational Pathways */}
				<section className="mt-8">
					<div className="mb-4">
						<h2 className="text-2xl font-bold tracking-tight text-zinc-900">
							Operational Pathways
						</h2>
						<p className="mt-1 text-sm text-zinc-600">
							Field roles. These are the front-line disciplines.
						</p>
					</div>
					<div className="grid gap-4 md:grid-cols-2">
						{operationalPaths.map((path) => {
							const Icon = path.icon;
							return (
								<Card
									key={path.id}
									className={cn(flatPanelClass, "gap-5", path.color)}
								>
									<CardHeader>
										<div
											className={cn(
												"mb-2 inline-flex size-10 items-center justify-center rounded-full text-white",
												path.iconColor,
											)}
										>
											<Icon className="size-5" aria-hidden />
										</div>
										<CardTitle className="text-xl">{path.name}</CardTitle>
									</CardHeader>
									<CardContent className="space-y-3 text-sm">
										<div>
											<p className="font-semibold text-zinc-900">What it is</p>
											<p className="mt-1 text-zinc-700">{path.whatItIs}</p>
										</div>
										<div>
											<p className="font-semibold text-zinc-900">
												What it takes
											</p>
											<p className="mt-1 text-zinc-700">{path.whatItTakes}</p>
										</div>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</section>

				{/* Support Pathways */}
				<section className="mt-8">
					<div className="mb-4">
						<h2 className="text-2xl font-bold tracking-tight text-zinc-900">
							Support Pathways
						</h2>
						<p className="mt-1 text-sm text-zinc-600">
							Off-field roles. Just as critical. Less mud.
						</p>
					</div>
					<div className="grid gap-4 sm:grid-cols-3">
						{supportPaths.map((path) => {
							const Icon = path.icon;
							return (
								<Card key={path.id} className={flatPanelClass}>
									<CardHeader>
										<div className="mb-2 inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
											<Icon className="size-4" aria-hidden />
										</div>
										<CardTitle className="text-lg">{path.name}</CardTitle>
									</CardHeader>
									<CardContent className="text-sm text-zinc-700">
										{path.whatItIs}
									</CardContent>
								</Card>
							);
						})}
					</div>
				</section>

				{/* Timeline */}
				<section className="mt-8">
					<Card className={flatPanelClass}>
						<CardHeader>
							<CardTitle className="text-2xl">What to expect</CardTitle>
							<CardDescription>
								From application to full member. This is the path.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<ol className="space-y-5">
								{timeline.map((item) => (
									<li key={item.step} className="flex gap-4">
										<div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
											{item.step}
										</div>
										<div className="flex-1">
											<h3 className="font-semibold text-zinc-900">
												{item.title}
											</h3>
											<p className="mt-1 text-sm text-zinc-700">
												{item.description}
											</p>
										</div>
									</li>
								))}
							</ol>
						</CardContent>
					</Card>
				</section>

				{/* The Ask */}
				<section className="mt-8">
					<Card className="border-primary/30 bg-primary text-primary-foreground">
						<CardHeader>
							<CardTitle className="text-2xl">The ask</CardTitle>
							<CardDescription className="text-primary-foreground/80">
								This is what you&apos;re signing up for. Be honest with yourself.
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-3 text-sm leading-relaxed">
							<p>
								We average 20-25 tasks per year. Often nights. Often weekends.
							</p>
							<p>You need your own basic outdoor gear to start.</p>
							<p>
								This is volunteer. No pay. But you&apos;ll be out with people who are
								there because they care.
							</p>
							<div className="mt-5 flex flex-wrap gap-3">
								<div className="press-button-shell">
									<a
										href="mailto:lsar@ladysmithsearchandrescue.com"
										className={cn(
											buttonVariants({ variant: "secondary", size: "lg" }),
											"press-button bevel-button rounded-[var(--radius-button)] border-white/90 bg-white text-primary hover:bg-white hover:text-primary",
										)}
										data-bevel="neutral"
									>
										Interested? Email us
										<ArrowRight className="size-4" aria-hidden />
									</a>
								</div>
							</div>
						</CardContent>
					</Card>
				</section>
			</main>
		</div>
	);
}
