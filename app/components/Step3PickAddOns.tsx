"use client";

import Image from "next/image";
import { FormData } from "./types";
import { addOns } from "./data";

interface Step3PickAddOnsProps {
	formData: FormData;
	onAddOnToggle: (addOnId: string) => void;
	onBack: () => void;
	onNext: () => void;
}

export default function Step3PickAddOns({
	formData,
	onAddOnToggle,
	onBack,
	onNext,
}: Step3PickAddOnsProps) {
	return (
		<div className="max-w-lg flex flex-col flex-1">
			<h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-2">
				Pick add-ons
			</h1>
			<p className="text-grey-500 mb-6 font-normal">
				Add-ons help enhance your gaming experience.
			</p>

			{/* Add-on Options */}
			<div className="space-y-4 mb-6">
				{(Object.values(addOns) as typeof addOns[keyof typeof addOns][]).map(
					(addOn) => {
						const isSelected = formData.addOns.includes(addOn.id);
						const price =
							formData.billingPeriod === "monthly"
								? addOn.monthly
								: addOn.yearly;

						return (
							<button
								key={addOn.id}
								type="button"
								onClick={() => onAddOnToggle(addOn.id)}
								className={`w-full p-4 border-2 rounded-lg text-left transition-all hover:border-purple-600 flex items-center gap-4 ${
									isSelected
										? "border-purple-600 bg-blue-50"
										: "border-purple-200"
								}`}
							>
								{/* Checkbox */}
								<div
									className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
										isSelected
											? "bg-purple-600 border-purple-600"
											: "border-purple-200"
									}`}
								>
									{isSelected && (
										<Image
											src="/images/icon-checkmark.svg"
											alt=""
											width={14}
											height={14}
											className="text-white"
										/>
									)}
								</div>

								{/* Content */}
								<div className="flex-1">
									<h3 className="font-bold text-blue-950 mb-0.5 text-base">
										{addOn.name}
									</h3>
									<p className="text-grey-500 text-sm">{addOn.description}</p>
								</div>

								{/* Price */}
								<div className="text-purple-600 font-medium text-sm">
									+${price}/{formData.billingPeriod === "monthly" ? "mo" : "yr"}
								</div>
							</button>
						);
					}
				)}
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
					className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
				>
					Next Step
				</button>
			</div>
		</div>
	);
}

