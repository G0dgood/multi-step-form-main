import { Plan, AddOn } from "./types";

export const plans: Record<"arcade" | "advanced" | "pro", Plan> = {
	arcade: {
		name: "Arcade",
		icon: "/images/icon-arcade.svg",
		monthly: 9,
		yearly: 90,
	},
	advanced: {
		name: "Advanced",
		icon: "/images/icon-advanced.svg",
		monthly: 12,
		yearly: 120,
	},
	pro: {
		name: "Pro",
		icon: "/images/icon-pro.svg",
		monthly: 15,
		yearly: 150,
	},
};

export const addOns: Record<string, AddOn> = {
	"online-service": {
		id: "online-service",
		name: "Online service",
		description: "Access to multiplayer games",
		monthly: 1,
		yearly: 10,
	},
	"larger-storage": {
		id: "larger-storage",
		name: "Larger storage",
		description: "Extra 1TB of cloud save",
		monthly: 2,
		yearly: 20,
	},
	"customizable-profile": {
		id: "customizable-profile",
		name: "Customizable Profile",
		description: "Custom theme on your profile",
		monthly: 2,
		yearly: 20,
	},
};

