"use client";

import Image from "next/image";
import { Step } from "./types";

interface SidebarProps {
	steps: Step[];
	currentStep: number;
}

export default function Sidebar({ steps, currentStep }: SidebarProps) {
	return (
		<aside className="hidden md:block relative md:w-[274px] rounded-xl overflow-hidden p-8 md:p-10 shrink-0 min-h-[568px] md:min-h-auto">
			<div className="absolute inset-0">
				<Image
					src="/images/bg-sidebar-desktop.svg"
					alt=""
					fill
					className="object-cover"
					priority
					aria-hidden="true"
				/>
			</div>
			<div className="relative z-10 space-y-6">
				{steps.map((step) => (
					<div key={step.number} className="flex items-center gap-4">
						<div
							className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold transition-colors text-sm ${currentStep === step.number || (currentStep === 5 && step.number === 4)
									? "bg-blue-300 border-blue-300 text-blue-950"
									: currentStep > step.number
										? "border-white bg-transparent text-white"
										: "border-white text-white bg-transparent"
								}`}
						>
							{step.number}
						</div>
						<div className="hidden md:block">
							<div className="text-blue-200 text-xs uppercase tracking-wide font-normal">
								Step {step.number}
							</div>
							<div className="text-sm font-bold uppercase tracking-wide text-white">
								{step.title}
							</div>
						</div>
					</div>
				))}
			</div>
		</aside>
	);
}

