"use client";

import { FormData } from "./types";

interface Step1PersonalInfoProps {
	formData: FormData;
	errors: Partial<Record<keyof FormData, string>>;
	onInputChange: (field: keyof FormData, value: string) => void;
	onNext: () => void;
}

export default function Step1PersonalInfo({
	formData,
	errors,
	onInputChange,
	onNext,
}: Step1PersonalInfoProps) {
	return (
		<div className="max-w-lg flex flex-col flex-1">
			<h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-2">
				Personal info
			</h1>
			<p className="text-grey-500 mb-8 font-normal">
				Please provide your name, email address, and phone number.
			</p>

			<div className="space-y-5">
				{/* Name Field */}
				<div>
					<div className="flex items-center justify-between mb-1.5">
						<label
							htmlFor="name"
							className="block text-sm font-medium text-blue-950"
						>
							Name
						</label>
						{errors.name && (
							<span className="text-sm font-medium text-red-500">
								{errors.name}
							</span>
						)}
					</div>
					<input
						type="text"
						id="name"
						value={formData.name}
						onChange={(e) => onInputChange("name", e.target.value)}
						placeholder="e.g. Stephen King"
						className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none text-blue-950 placeholder:text-grey-500 font-medium ${errors.name
								? "border-red-500 focus:border-red-500"
								: "border-purple-200 focus:border-purple-600"
							}`}
					/>
				</div>

				{/* Email Field */}
				<div>
					<div className="flex items-center justify-between mb-1.5">
						<label
							htmlFor="email"
							className="block text-sm font-medium text-blue-950"
						>
							Email Address
						</label>
						{errors.email && (
							<span className="text-sm font-medium text-red-500">
								{errors.email}
							</span>
						)}
					</div>
					<input
						type="email"
						id="email"
						value={formData.email}
						onChange={(e) => onInputChange("email", e.target.value)}
						placeholder="e.g. stephenking@lorem.com"
						className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none text-blue-950 placeholder:text-grey-500 font-medium ${errors.email
								? "border-red-500 focus:border-red-500"
								: "border-purple-200 focus:border-purple-600"
							}`}
					/>
				</div>

				{/* Phone Field */}
				<div>
					<div className="flex items-center justify-between mb-1.5">
						<label
							htmlFor="phone"
							className="block text-sm font-medium text-blue-950"
						>
							Phone Number
						</label>
						{errors.phone && (
							<span className="text-sm font-medium text-red-500">
								{errors.phone}
							</span>
						)}
					</div>
					<input
						type="tel"
						id="phone"
						value={formData.phone}
						onChange={(e) => onInputChange("phone", e.target.value)}
						placeholder="e.g. +1 234 567 890"
						className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none text-blue-950 placeholder:text-grey-500 font-medium ${errors.phone
								? "border-red-500 focus:border-red-500"
								: "border-purple-200 focus:border-purple-600"
							}`}
					/>
				</div>
			</div>

			{/* Navigation - Hidden on mobile, shown on desktop */}
			<div className="hidden md:flex justify-end mt-10 md:mt-auto md:pt-8">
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

