import { ReactNode } from "react";

interface PostProps {
	username: string;
	title: string;
	createdAt: string | Date;
	children: ReactNode;
}

export default function Post({ username, title, createdAt, children }: PostProps) {
	const formattedDate = typeof createdAt === "string" ? new Date(createdAt) : createdAt;

	return (
		<article
			className={`max-w-2xl mx-auto rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tetriary/10 dark:from-dark-primary/10 dark:via-dark-quaternary/10 dark:to-dark-tetriary/10 transform transition-all duration-200 hover:shadow-lg p-3 sm:p-4 mb-3`}
		>
			<header className="mb-4">
				<h2 className="text-2xl md:text-3xl font-bold text-light-primary leading-snug wrap-anywhere">
					{title}
				</h2>
			</header>
			<div className="text-light-primary-darker space-y-3 leading-relaxed wrap-anywhere whitespace-pre-wrap">
				{children}
			</div>
			<div className="mt-4 border-t border-light-secondary pt-3 text-sm text-light-secondary text-right italic wrap-anywhere">
				{username} • {typeof createdAt === "string" ? createdAt : createdAt.toLocaleString("pl-PL")}
			</div>
		</article>
	);
}
