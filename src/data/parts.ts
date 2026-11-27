export const PARTS = [
	{ key: 'foundations', numeral: 'I', title: 'Foundations', blurb: 'What a container really is, down to the kernel.' },
	{ key: 'control-loop', numeral: 'II', title: 'The Control Loop', blurb: 'Desired state, and the machinery that makes it true.' },
	{ key: 'workloads', numeral: 'III', title: 'Workloads', blurb: 'The objects that run your code, and why each exists.' },
	{ key: 'networking', numeral: 'IV', title: 'Networking', blurb: 'How a packet finds a Pod that moved a minute ago.' },
	{ key: 'state-and-config', numeral: 'V', title: 'State & Config', blurb: 'Data that must outlive the container that wrote it.' },
	{ key: 'production', numeral: 'VI', title: 'Running in Production', blurb: 'Keeping it healthy, secure and observable under load.' },
	{ key: 'extending', numeral: 'VII', title: 'Extending Kubernetes', blurb: 'Teaching the API new nouns, and shipping manifests.' },
	{ key: 'eks', numeral: 'VIII', title: 'Kubernetes on AWS', blurb: 'EKS, VPC networking, IAM for Pods, Karpenter and KEDA.' },
	{ key: 'advanced-aws', numeral: 'IX', title: 'Advanced AWS', blurb: 'Large clusters, cost, multi-account fleets and Auto Mode.' },
] as const;

export type PartKey = (typeof PARTS)[number]['key'];
export const PART_KEYS = PARTS.map((p) => p.key) as [PartKey, ...PartKey[]];

export const SITE = {
	title: 'Kubernetes from First Principles',
	short: 'KFP',
	tagline: 'A field manual for Kubernetes and Amazon EKS',
	description:
		'Learn Kubernetes from first principles: containers, the control loop, Pods, Services, networking, storage, autoscaling, then Amazon EKS, Karpenter and KEDA. A free, chapter-by-chapter Kubernetes tutorial with diagrams and runnable examples.',
	repo: 'https://github.com/madhav-wakhare/kubernetes-from-first-principles',
	author: 'Madhav Wakhare',
};
