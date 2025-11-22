"use client";

import Image from "next/image";
import { FormData } from "./types";
import { plans } from "./data";

interface Step2SelectPlanProps {
	formData: FormData;
	onPlanChange: (plan: "arcade" | "advanced" | "pro") => void;
	onBillingPeriodChange: (period: "monthly" | "yearly") => void;
	onBack: () => void;
	onNext: () => void;
}

export default function Step2SelectPlan({
	formData,
	onPlanChange,
	onBillingPeriodChange,
	onBack,
	onNext,
}: Step2SelectPlanProps) {
	return (
		<div className="max-w-lg flex flex-col flex-1">
			<h1 className="text-2xl md:text-4xl font-bold text-blue-950 mb-2">
				Select your plan
			</h1>
			<p className="text-grey-500 mb-4 md:mb-6 font-normal text-sm md:text-base">
				You have the option of monthly or yearly billing.
			</p>

			{/* Plan Options */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
				{(Object.keys(plans) as Array<keyof typeof plans>).map((planKey) => {
					const plan = plans[planKey];
					const isSelected = formData.plan === planKey;
					const price =
						formData.billingPeriod === "monthly"
							? plan.monthly
							: plan.yearly;

					return (
						<button
							key={planKey}
							type="button"
							onClick={() => onPlanChange(planKey)}
							className={`relative p-3 md:p-4 border-2 rounded-lg text-left transition-all hover:border-purple-600 flex md:flex-col items-center md:items-start gap-3 md:gap-0 ${isSelected
									? "border-purple-600 bg-blue-50"
									: "border-purple-200"
								}`}
						>
							<div className="md:mb-auto shrink-0">
								<Image
									src={plan.icon}
									alt={plan.name}
									width={40}
									height={40}
									className="md:mb-10"
								/>
							</div>
							<div className="flex-1">
								<h3 className="font-bold text-blue-950 mb-1 text-base">
									{plan.name}
								</h3>
								<p className="text-grey-500 text-sm">
									${price}/
									{formData.billingPeriod === "monthly" ? "mo" : "yr"}
								</p>
								{formData.billingPeriod === "yearly" && (
									<p className="text-blue-950 text-xs mt-1">2 months free</p>
								)}
							</div>
						</button>
					);
				})}
			</div>

			{/* Billing Toggle */}
			<div className="bg-blue-50 p-3 md:p-4 rounded-lg mb-4 md:mb-6">
				<div className="flex items-center justify-center gap-6">
					<span
						className={`text-sm font-medium transition-colors ${formData.billingPeriod === "monthly"
								? "text-blue-950"
								: "text-grey-500"
							}`}
					>
						Monthly
					</span>
					<button
						type="button"
						onClick={() =>
							onBillingPeriodChange(
								formData.billingPeriod === "monthly" ? "yearly" : "monthly"
							)
						}
						className="relative w-12 h-6 bg-blue-950 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2"
						aria-label={`Switch to ${formData.billingPeriod === "monthly" ? "yearly" : "monthly"} billing`}
					>
						<span
							className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.billingPeriod === "yearly"
									? "translate-x-6"
									: "translate-x-0"
								}`}
						/>
					</button>
					<span
						className={`text-sm font-medium transition-colors ${formData.billingPeriod === "yearly"
								? "text-blue-950"
								: "text-grey-500"
							}`}
					>
						Yearly
					</span>
				</div>
			</div>

			{/* Navigation - Hidden on mobile, shown on desktop */}
			<div className="hidden md:flex items-center justify-between mt-auto pt-8">
				<button
					type="button"
					onClick={onBack}
					className="text-grey-500 font-medium hover:text-blue-950 transition-colors"
				>
					Go Back
				</button>
				<button
					type="button"
					onClick={onNext}
					disabled={!formData.plan}
					className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm disabled:opacity-50 disabled:cursor-not-allowed"
				>
					Next Step
				</button>
			</div>
		</div>
	);
}

