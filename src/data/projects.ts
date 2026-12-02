export const projects = [
	{
		slug: "ticket-desk",
		name: "Ticket Desk",
		label: "Backend services",
		status: "Experimental",
		summary:
			"An experimental approval-workflow API built with FastAPI and PostgreSQL, with transactional persistence, concurrency-safe lifecycle transitions, and an audit history.",
	},
	{
		slug: "policy-mesh",
		name: "Policy Mesh",
		label: "AI Governance",
		status: "Educational experiment",
		summary:
			"An experimental gateway for policy-driven routing across local and cloud LLM providers, with explicit decisions and audit history.",
	},
	{
		slug: "stacklayer",
		name: "StackLayer",
		label: "Platform Lab",
		status: "Active",
		summary:
			"A reproducible Kubernetes lab for exploring application delivery, GitOps, and observability.",
	},
	{
		slug: "linktuate",
		name: "Linktuate",
		label: "Developer Tooling",
		status: "In progress",
		summary:
			"Website validation tool for structured analysis of site health and trust signals.",
	},
	{
		slug: "terralens",
		name: "TerraLens",
		label: "Infrastructure Analysis",
		status: "Coming soon",
		summary:
			"Terraform analysis tool for surfacing infrastructure risk before deployment.",
	},
] as const;

export type Project = (typeof projects)[number];
