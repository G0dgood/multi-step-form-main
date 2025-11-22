"use client";

import { FormData } from "./types";
import { plans, addOns } from "./data";

interface Step4FinishingUpProps {
	formData: FormData;
	onChangePlan: () => void;
	onBack: () => void;
	onConfirm: () => void;
}

export default function Step4FinishingUp({
	formData,
	onChangePlan,
	onBack,
	onConfirm,
}: Step4FinishingUpProps) {
	if (!formData.plan) return null;

	const plan = plans[formData.plan];
	const planPrice =
		formData.billingPeriod === "monthly" ? plan.monthly : plan.yearly;

	const total =
		planPrice +
		formData.addOns.reduce((sum, addOnId) => {
			const addOn = addOns[addOnId];
			if (!addOn) return sum;
			return (
				sum +
				(formData.billingPeriod === "monthly" ? addOn.monthly : addOn.yearly)
			);
		}, 0);

	return (
		<div className="max-w-lg flex flex-col flex-1">
			<h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-2">
				Finishing up
			</h1>
			<p className="text-grey-500 mb-6 font-normal">
				Double-check everything looks OK before confirming.
			</p>

			{/* Summary Box */}
			<div className="bg-blue-50 rounded-lg border border-purple-200 mb-6 overflow-hidden">
				{/* Plan Summary */}
				<div className="p-4 bg-blue-100 border-b border-purple-200">
					<div className="flex items-start justify-between">
						<div className="flex flex-col">
							<h3 className="font-bold text-blue-950">
								{plan.name} ({formData.billingPeriod === "monthly" ? "Monthly" : "Yearly"})
							</h3>
							<button
								type="button"
								onClick={onChangePlan}
								className="text-purple-600 text-sm underline hover:text-purple-800 transition-colors mt-1 text-left"
							>
								Change
							</button>
						</div>
						<div className="font-bold text-blue-950">
							${planPrice}/{formData.billingPeriod === "monthly" ? "mo" : "yr"}
						</div>
					</div>
				</div>

				{/* Add-ons Summary */}
				{formData.addOns.length > 0 ? (
					<div className="p-4 bg-white space-y-3">
						{formData.addOns.map((addOnId) => {
							const addOn = addOns[addOnId];
							if (!addOn) return null;
							const price =
								formData.billingPeriod === "monthly"
									? addOn.monthly
									: addOn.yearly;
							return (
								<div key={addOnId} className="flex items-center justify-between">
									<span className="text-grey-500 text-sm">{addOn.name}</span>
									<span className="text-blue-950 text-sm font-medium">
										+${price}/{formData.billingPeriod === "monthly" ? "mo" : "yr"}
									</span>
								</div>
							);
						})}
					</div>
				) : (
					<div className="p-4 bg-white">
						<p className="text-grey-500 text-sm">No add-ons selected</p>
					</div>
				)}
			</div>

			{/* Total */}
			<div className="flex items-center justify-between px-4 mb-6">
				<span className="text-grey-500 text-sm">
					Total (per {formData.billingPeriod === "monthly" ? "month" : "year"})
				</span>
				<span className="text-purple-600 font-bold text-lg">
					${total}/{formData.billingPeriod === "monthly" ? "mo" : "yr"}
				</span>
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
					onClick={onConfirm}
					className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
				>
					Confirm
				</button>
			</div>
		</div>
	);
}

