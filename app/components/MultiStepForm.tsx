"use client";

import { useState } from "react";
import { FormData } from "./types";
import { steps } from "./constants";
import Sidebar from "./Sidebar";
import MobileHeader from "./MobileHeader";
import Step1PersonalInfo from "./Step1PersonalInfo";
import Step2SelectPlan from "./Step2SelectPlan";
import Step3PickAddOns from "./Step3PickAddOns";
import Step4FinishingUp from "./Step4FinishingUp";
import Step5ThankYou from "./Step5ThankYou";

export default function MultiStepForm() {
	const [currentStep, setCurrentStep] = useState(1);
	const [formData, setFormData] = useState<FormData>({
		name: "Vanessa Mint",
		email: "vanessamint@",
		phone: "",
		plan: null,
		billingPeriod: "monthly",
		addOns: [],
	});
	const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({
		phone: "This field is required",
	});

	const validateEmail = (email: string): boolean => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	};

	const validateStep1 = (): boolean => {
		const newErrors: Partial<Record<keyof FormData, string>> = {};

		// Validate Name
		if (!formData.name.trim()) {
			newErrors.name = "This field is required";
		}

		// Validate Email
		if (!formData.email.trim()) {
			newErrors.email = "This field is required";
		} else if (!validateEmail(formData.email)) {
			newErrors.email = "Invalid email address";
		}

		// Validate Phone
		if (!formData.phone.trim()) {
			newErrors.phone = "This field is required";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleInputChange = (field: keyof FormData, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }));

		// Clear error for this field when user starts typing
		if (errors[field]) {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[field];
				return newErrors;
			});
		}

		// Validate email format in real-time
		if (field === "email" && value.trim()) {
			if (!validateEmail(value)) {
				setErrors((prev) => ({ ...prev, email: "Invalid email address" }));
			} else {
				// Clear error if email becomes valid
				setErrors((prev) => {
					const newErrors = { ...prev };
					delete newErrors.email;
					return newErrors;
				});
			}
		}
	};

	const handleStep1Next = () => {
		if (validateStep1()) {
			setCurrentStep(2);
		}
	};

	const handlePlanChange = (plan: "arcade" | "advanced" | "pro") => {
		setFormData((prev) => ({ ...prev, plan }));
	};

	const handleBillingPeriodChange = (period: "monthly" | "yearly") => {
		setFormData((prev) => ({ ...prev, billingPeriod: period }));
	};

	const handleAddOnToggle = (addOnId: string) => {
		setFormData((prev) => ({
			...prev,
			addOns: prev.addOns.includes(addOnId)
				? prev.addOns.filter((id) => id !== addOnId)
				: [...prev.addOns, addOnId],
		}));
	};

	const handleConfirm = () => {
		console.log("Form submitted:", formData);
		setCurrentStep(5);
	};

	return (
		<div className="min-h-screen bg-blue-100 md:flex md:items-center md:justify-center md:p-4">
			<div className="bg-white md:rounded-xl md:shadow-lg w-full md:max-w-4xl md:overflow-hidden flex flex-col md:flex-row md:p-6">
				{/* Mobile Header */}
				<MobileHeader steps={steps} currentStep={currentStep} />

				{/* Desktop Sidebar */}
				<Sidebar steps={steps} currentStep={currentStep} />

				{/* Main Content */}
				<main className="flex-1 p-6 md:p-12 lg:p-16 flex flex-col bg-white md:rounded-r-xl -mt-20 md:mt-0 mx-4 md:mx-0 rounded-t-xl md:rounded-t-none shadow-lg md:shadow-none relative z-20 pb-20 md:pb-6">
					{currentStep === 1 && (
						<Step1PersonalInfo
							formData={formData}
							errors={errors}
							onInputChange={handleInputChange}
							onNext={handleStep1Next}
						/>
					)}

					{currentStep === 2 && (
						<Step2SelectPlan
							formData={formData}
							onPlanChange={handlePlanChange}
							onBillingPeriodChange={handleBillingPeriodChange}
							onBack={() => setCurrentStep(1)}
							onNext={() => setCurrentStep(3)}
						/>
					)}

					{currentStep === 3 && (
						<Step3PickAddOns
							formData={formData}
							onAddOnToggle={handleAddOnToggle}
							onBack={() => setCurrentStep(2)}
							onNext={() => setCurrentStep(4)}
						/>
					)}

					{currentStep === 4 && (
						<Step4FinishingUp
							formData={formData}
							onChangePlan={() => setCurrentStep(2)}
							onBack={() => setCurrentStep(3)}
							onConfirm={handleConfirm}
						/>
					)}

					{currentStep === 5 && <Step5ThankYou />}
				</main>

				{/* Mobile Footer - for steps 1, 2, 3, 4 */}
				{(currentStep === 1 || currentStep === 2 || currentStep === 3 || currentStep === 4) && (
					<div className="fixed bottom-0 left-0 right-0 bg-white border-t border-purple-200 md:hidden px-4 py-4 z-30">
						<div className="flex items-center justify-between max-w-4xl mx-auto">
							{currentStep === 1 && (
								<>
									<div></div>
									<button
										type="button"
										onClick={handleStep1Next}
										className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
									>
										Next Step
									</button>
								</>
							)}
							{currentStep === 2 && (
								<>
									<button
										type="button"
										onClick={() => setCurrentStep(1)}
										className="text-grey-500 font-medium hover:text-blue-950 transition-colors"
									>
										Go Back
									</button>
									<button
										type="button"
										onClick={() => setCurrentStep(3)}
										disabled={!formData.plan}
										className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm disabled:opacity-50 disabled:cursor-not-allowed"
									>
										Next Step
									</button>
								</>
							)}
							{currentStep === 3 && (
								<>
									<button
										type="button"
										onClick={() => setCurrentStep(2)}
										className="text-grey-500 font-medium hover:text-blue-950 transition-colors"
									>
										Go Back
									</button>
									<button
										type="button"
										onClick={() => setCurrentStep(4)}
										className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
									>
										Next Step
									</button>
								</>
							)}
							{currentStep === 4 && (
								<>
									<button
										type="button"
										onClick={() => setCurrentStep(3)}
										className="text-grey-500 font-medium hover:text-blue-950 transition-colors"
									>
										Go Back
									</button>
									<button
										type="button"
										onClick={handleConfirm}
										className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
									>
										Confirm
									</button>
								</>
							)}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
