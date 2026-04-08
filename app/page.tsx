"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useState } from "react";
import {
	ArrowRight,
	Binoculars,
	ChevronDown,
	Heart,
	Plus,
	ShieldCheck,
	Users,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const pathways = [
	{
		id: "curious",
		icon: Binoculars,
		title: "What do we actually do?",
		description:
			"Ground search, rope rescue, swiftwater, and why your neighbours volunteer their weekends for it.",
		action: "Find out",
		href: "/about",
		isEmergency: false,
	},
	{
		id: "join",
		icon: Users,
		title: "Join the team",
		description:
			"Pick your path — gsar, ropes, swiftwater, and much more. We'll tell you what it takes.",
		action: "Learn How",
		href: "/join",
		isEmergency: false,
	},
	{
		id: "emergency",
		icon: Plus,
		title: "Someone is lost or hurt?",
		description:
			"Call 911. That's it. Don't wait. Don't search alone. Don't feel bad about calling.",
		action: "Call 911",
		href: "tel:911",
		isEmergency: true,
	},
	{
		id: "donate",
		icon: Heart,
		title: "Fund the gear, fund the training",
		description:
			"Every dollar goes to equipment, courses, and keeping 35 volunteers ready to move at 2 AM.",
		action: "Donate",
		href: "/donate",
		isEmergency: false,
	},
] as const;

export default function Home() {
	const [heroGridOffset, setHeroGridOffset] = useState(0);

	const syncHeroParallax = useEffectEvent(() => {
		setHeroGridOffset(Math.min(window.scrollY * 0.22, 140));
	});

	useEffect(() => {
		let frame = 0;

		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = window.requestAnimationFrame(() => {
				syncHeroParallax();
			});
		};

		syncHeroParallax();
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
		};
	}, []);

	return (
		<div className="min-h-screen">
			{/* Hero Section */}
			<section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0f4c9c] via-[#0c2a6b] to-black px-4 text-white">
				{/* Topographic texture overlay */}
				<div
					className="pointer-events-none absolute -inset-x-6 -inset-y-10 opacity-[0.18] will-change-transform"
					style={{
						backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
						transform: `translate3d(0, ${heroGridOffset}px, 0) scale(1.08)`,
					}}
				/>
				<div
					className="pointer-events-none absolute inset-0 opacity-70"
					style={{
						background:
							"radial-gradient(circle at 50% 35%, rgba(255,255,255,0.14), transparent 34%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0.18))",
						transform: `translate3d(0, ${heroGridOffset * -0.14}px, 0) scale(1.04)`,
					}}
				/>

				{/* Content */}
				<div className="relative z-10 mx-auto max-w-4xl text-center lg:text-left">
					<div className="rounded-[var(--radius-surface)] border border-white/35 bg-white/12 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_24px_80px_rgba(1,10,34,0.32)] backdrop-blur-xl backdrop-saturate-150 sm:p-8 lg:p-10">
						<p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200/80">
							Ladysmith Search & Rescue
						</p>

						<h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl">
							When someone is missing, we move.
						</h1>

						<p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-100/90 lg:mx-0 lg:text-xl">
							Volunteer ground search and rescue serving Ladysmith and area. We
							train year-round. We respond 24/7. Rescue is always free.
						</p>

						{/* CTA Buttons */}
						<div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
							<div className="press-button-shell">
								<button
									onClick={() => {
										document
											.getElementById("pathways")
											?.scrollIntoView({ behavior: "smooth" });
									}}
									className={cn(
										buttonVariants({ variant: "outline", size: "lg" }),
										"press-button rounded-[var(--radius-button)] px-8 py-6 text-base !bg-white !text-zinc-900 hover:!bg-white hover:!text-zinc-900",
									)}
								>
									Learn what we do
								</button>
							</div>
						</div>

						{/* Trust line */}
						<div className="mt-6 flex items-center justify-center gap-2 text-sm text-emerald-100/85 lg:justify-start">
							<ShieldCheck className="size-5" aria-hidden />
							<span>
								Rescue is free in British Columbia. Calling early helps us find
								you faster.
							</span>
						</div>
					</div>
				</div>

				{/* Scroll indicator */}
				<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
					<ChevronDown className="size-8 text-white/50" aria-hidden />
				</div>
			</section>

			{/* Main content wrapper */}
			<main className="bg-[radial-gradient(circle_at_top,rgba(196,221,234,0.45),transparent_45%),linear-gradient(180deg,#f8fafc_0%,#eef3f7_100%)] text-zinc-900">
				<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
					<section
						id="pathways"
						className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4"
					>
						{pathways.map((pathway) => {
							const Icon = pathway.icon;

							return (
								<div
									key={pathway.id}
									className={cn(
										"press-card-shell",
										pathway.isEmergency && "sm:col-span-2 md:col-span-1",
									)}
								>
									<Card
										className={cn(
											"press-card-face h-full rounded-[var(--radius-surface)] py-6 text-zinc-900",
											pathway.isEmergency
												? "!bg-[#fff2e8] border-red-300/80"
												: "!bg-white",
										)}
									>
										<CardHeader className="gap-4">
											<div
												className={cn(
													"inline-flex size-11 items-center justify-center rounded-full border",
													pathway.isEmergency
														? "border-white/30 bg-red-600 text-white"
														: "border-zinc-900/15 bg-zinc-900 text-white",
												)}
											>
												<Icon className="size-4" aria-hidden />
											</div>
											<CardTitle
												className={cn(
													"text-[2rem] leading-[1.05] tracking-tight text-zinc-900",
												)}
											>
												{pathway.title}
											</CardTitle>
											<CardDescription
												className={cn(
													"text-base leading-relaxed text-zinc-600",
													pathway.isEmergency && "text-red-900/70",
												)}
											>
												{pathway.description}
											</CardDescription>
										</CardHeader>
										<CardFooter className="mt-auto pt-2">
											{pathway.isEmergency ? (
												<div className="w-full text-center text-base font-semibold text-red-700">
													{pathway.action}
												</div>
											) : (
												<Link
													href={pathway.href}
													className={cn(
														buttonVariants({ variant: "ghost" }),
														"px-0 text-base text-zinc-900 hover:bg-transparent hover:text-zinc-900",
													)}
												>
													{pathway.action}
													<ArrowRight className="size-4" aria-hidden />
												</Link>
											)}
										</CardFooter>
									</Card>
								</div>
							);
						})}
					</section>

					<section id="curious" className="mt-12 scroll-mt-8">
						<Card className="rounded-[var(--radius-surface)] border-[1.5px] border-zinc-900/92 bg-white shadow-none">
							<CardHeader>
								<CardTitle className="text-2xl">
									Curious or need non-emergency help?
								</CardTitle>
								{/* <CardDescription>
									Fast facts first. Details second.
								</CardDescription> */}
							</CardHeader>
							<CardContent className="space-y-4 text-zinc-700">
								<p>
									LSAR is a non-profit society with more than 30 members. We
									train for ground search, rope rescue, and swiftwater response.
								</p>
								<p>
									We also offer the AdventureSmart program to help people make
									safer choices before heading outdoors.
								</p>
								<p>
									Non-emergency requests and public education inquiries can be
									sent to lsar@ladysmithsearchandrescue.com.
								</p>
							</CardContent>
						</Card>
					</section>
				</div>
			</main>
		</div>
	);
}
