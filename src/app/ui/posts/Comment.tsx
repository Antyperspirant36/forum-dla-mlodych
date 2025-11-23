export type CommentProps = {
	username: string;
	children: React.ReactNode;
	createdAt: string | Date;
};

export default function Comment({ username, children, createdAt }: CommentProps) {
	return (
		<article
			className={`max-w-2xl mx-auto rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tetriary/10 dark:from-dark-primary/10 dark:via-dark-quaternary/10 dark:to-dark-tetriary/10 transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg p-3 sm:p-4 mb-2`}
		>
			<div className={`prose max-w-none text-light-primary leading-relaxed ${"prose-sm"} wrap-anywhere`}>
				{children}
			</div>
			<div className="mt-4 border-t border-light-secondary pt-3 text-sm text-light-secondary text-right italic">
				{username} • {typeof createdAt === "string" ? createdAt : createdAt.toLocaleString("pl-PL")}
			</div>
		</article>
	);
}
