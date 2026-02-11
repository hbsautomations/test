import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DottedSurface } from "@/components/ui/dotted-surface";

gsap.registerPlugin(SplitText, useGSAP);

interface HeroProps {
	title: string;
	description: string;
	badgeText?: string;
	badgeLabel?: string;
	ctaButtons?: Array<{ text: string; href?: string; primary?: boolean }>;
	microDetails?: Array<string>;
}

const SyntheticHero = ({
	title = "An experiment in light, motion, and the quiet chaos between.",
	description = "Experience a new dimension of interaction — fluid, tactile, and alive. Designed for creators who see beauty in motion.",
	badgeText = "React Three Fiber",
	badgeLabel = "Experience",
	ctaButtons = [
		{ text: "Explore the Canvas", href: "#explore", primary: true },
		{ text: "Learn More", href: "#learn-more" },
	],
	microDetails = [
		"Immersive shader landscapes",
		"Hand-tuned motion easing",
		"Responsive, tactile feedback",
	],
}: HeroProps) => {
	const sectionRef = useRef<HTMLElement | null>(null);
	const badgeWrapperRef = useRef<HTMLDivElement | null>(null);
	const headingRef = useRef<HTMLHeadingElement | null>(null);
	const paragraphRef = useRef<HTMLParagraphElement | null>(null);
	const ctaRef = useRef<HTMLDivElement | null>(null);
	const microRef = useRef<HTMLUListElement | null>(null);

	useGSAP(
		() => {
			if (!headingRef.current) return;

			document.fonts.ready.then(() => {
				const split = new SplitText(headingRef.current!, {
					type: "lines",
					wordsClass: "hero-lines",
				});

				gsap.set(split.lines, {
					filter: "blur(16px)",
					yPercent: 24,
					autoAlpha: 0,
					scale: 1.04,
					transformOrigin: "50% 100%",
				});

				if (badgeWrapperRef.current) {
					gsap.set(badgeWrapperRef.current, { autoAlpha: 0, y: -8 });
				}
				if (paragraphRef.current) {
					gsap.set(paragraphRef.current, { autoAlpha: 0, y: 8 });
				}
				if (ctaRef.current) {
					gsap.set(ctaRef.current, { autoAlpha: 0, y: 8 });
				}

				const microItems = microRef.current
					? Array.from(microRef.current.querySelectorAll("li"))
					: [];
				if (microItems.length > 0) {
					gsap.set(microItems, { autoAlpha: 0, y: 6 });
				}

				const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

				if (badgeWrapperRef.current) {
					tl.to(
						badgeWrapperRef.current,
						{ autoAlpha: 1, y: 0, duration: 0.5 },
						0,
					);
				}

				tl.to(
					split.lines,
					{
						filter: "blur(0px)",
						yPercent: 0,
						autoAlpha: 1,
						scale: 1,
						duration: 0.9,
						stagger: 0.12,
					},
					0.1,
				);

				if (paragraphRef.current) {
					tl.to(
						paragraphRef.current,
						{ autoAlpha: 1, y: 0, duration: 0.5 },
						"-=0.55",
					);
				}

				if (ctaRef.current) {
					tl.to(
						ctaRef.current,
						{ autoAlpha: 1, y: 0, duration: 0.5 },
						"-=0.35",
					);
				}

				if (microItems.length > 0) {
					tl.to(
						microItems,
						{ autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 },
						"-=0.25",
					);
				}
			});
		},
		{ scope: sectionRef },
	);

	return (
		<section
			ref={sectionRef}
			className="relative flex items-center justify-center min-h-screen overflow-hidden"
		>
			<DottedSurface />

			<div className="relative z-10 flex flex-col items-center text-center px-6">
				<div ref={badgeWrapperRef}>
					<Badge className="mb-6 bg-white/10 hover:bg-white/15 text-emerald-300 backdrop-blur-md border border-white/20 uppercase tracking-wider font-medium flex items-center gap-2 px-4 py-1.5">
						<span className="text-[10px] font-light tracking-[0.18em] text-emerald-100/80">
							{badgeLabel}
						</span>
						<span className="h-1 w-1 rounded-full bg-emerald-200/60" />
						<span className="text-xs font-light tracking-tight text-emerald-200">
							{badgeText}
						</span>
					</Badge>
				</div>

				<h1
					ref={headingRef}
					className="text-5xl md:text-7xl max-w-4xl font-light tracking-tight text-white mb-4"
				>
					{title}
				</h1>

				<p
					ref={paragraphRef}
					className="text-emerald-50/80 text-lg max-w-2xl mx-auto mb-10 font-light"
				>
					{description}
				</p>

				<div
					ref={ctaRef}
					className="flex flex-wrap items-center justify-center gap-4"
				>
					{ctaButtons.map((button, index) => {
						const isPrimary = button.primary ?? index === 0;
						const classes = isPrimary
							? "px-8 py-3 rounded-xl text-base font-medium backdrop-blur-lg bg-emerald-400/80 hover:bg-emerald-300/80 shadow-lg transition-all cursor-pointer"
							: "px-8 py-3 rounded-xl text-base font-medium border-white/30 text-black hover:bg-white/10 backdrop-blur-lg transition-all cursor-pointer";

						if (button.href) {
							const isExternal = button.href.startsWith('http') || button.href.startsWith('//');

							return (
								<Button
									key={index}
									variant={isPrimary ? undefined : "outline"}
									className={classes}
									asChild
								>
									{isExternal ? (
										<a href={button.href}>{button.text}</a>
									) : (
										<Link to={button.href}>{button.text}</Link>
									)}
								</Button>
							);
						}

						return (
							<Button
								key={index}
								variant={isPrimary ? undefined : "outline"}
								className={classes}
							>
								{button.text}
							</Button>
						);
					})}
				</div>

				{microDetails.length > 0 && (
					<ul
						ref={microRef}
						className="mt-8 flex flex-wrap justify-center gap-6 text-xs font-light tracking-tight text-emerald-100/70"
					>
						{microDetails.map((detail, index) => (
							<li key={index} className="flex items-center gap-2">
								<span className="h-1 w-1 rounded-full bg-emerald-200/60" />
								{detail}
							</li>
						))}
					</ul>
				)}
			</div>
		</section>
	);
};

export default SyntheticHero;
