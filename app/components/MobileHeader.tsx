"use client";

import Image from "next/image";
import { Step } from "./types";

interface MobileHeaderProps {
	steps: Step[];
	currentStep: number;
}

export default function MobileHeader({ steps, currentStep }: MobileHeaderProps) {
	return (
		<div className="relative md:hidden h-[272px] w-full">
			{/* Mobile Background */}
			<div className="absolute inset-0">
				<Image
					src="/images/bg-sidebar-mobile.svg"
					alt=""
					fill
					className="object-cover"
					priority
					aria-hidden="true"
				/>
			</div>
			{/* Steps Indicator */}
			<div className="relative z-10 flex items-center justify-center gap-4 h-full px-8">
				{steps.map((step) => (
					<div key={step.number} className="flex flex-col items-center">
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
					</div>
				))}
			</div>
		</div>
	);
}

