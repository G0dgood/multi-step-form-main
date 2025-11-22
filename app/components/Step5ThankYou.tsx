"use client";

import Image from "next/image";

export default function Step5ThankYou() {
	return (
		<div className="max-w-lg flex flex-col flex-1 items-center justify-center text-center py-8 md:py-12">
			{/* Thank You Icon */}
			<div className="mb-6">
				<Image
					src="/images/icon-thank-you.svg"
					alt="Thank you"
					width={80}
					height={80}
					className="mx-auto"
				/>
			</div>

			{/* Heading */}
			<h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-3">
				Thank you!
			</h1>

			{/* Message */}
			<p className="text-grey-500 font-normal leading-relaxed max-w-md">
				Thanks for confirming your subscription! We hope you have fun using our
				platform. If you ever need support, please feel free to email us at{" "}
				<a
					href="mailto:support@loremgaming.com"
					className="text-blue-950 hover:text-purple-600 transition-colors underline"
				>
					support@loremgaming.com
				</a>
				.
			</p>
		</div>
	);
}

