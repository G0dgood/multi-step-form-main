export interface FormData {
	name: string;
	email: string;
	phone: string;
	plan: "arcade" | "advanced" | "pro" | null;
	billingPeriod: "monthly" | "yearly";
	addOns: string[];
}

export interface Plan {
	name: string;
	icon: string;
	monthly: number;
	yearly: number;
}

export interface AddOn {
	id: string;
	name: string;
	description: string;
	monthly: number;
	yearly: number;
}

export interface Step {
	number: number;
	title: string;
}

