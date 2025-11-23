"use client";

import { useEffect, useState } from "react";
import { getPostTitles } from "../lib/actions";
import Link from "next/link";

export default function Posts() {
	const [posts, setPosts] = useState<any[]>([]);
	useEffect(() => {
		getPostTitles().then((postsTitles) => setPosts(postsTitles));
	}, []);
	return (
		<article
			className={`max-w-2xl mx-auto rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tetriary/10 dark:from-dark-primary/10 dark:via-dark-quaternary/10 dark:to-dark-tetriary/10 transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg p-3 sm:p-4 mb-3 mt-1 sm:mt-5`}
		>
			<header className="mb-4">
				<h2 className="text-2xl md:text-3xl font-bold text-light-primary leading-snug text-center">Posty</h2>
			</header>
			<ul>
				{posts
					.sort((postA, postB) => new Date(postA.date).getTime() - new Date(postB.date).getTime())
					.map((post) => (
						<li key={post.id}>
							<Link
								href={`posts/${post.id}`}
								className="border-b-2 py-3 my-2 text-light-secondary flex w-full"
							>
								<div className="text-xl wrap-anywhere">{post.title}</div>
								<div className="ms-auto w-fit text-light-quaternary">
									{new Date(post.date).toLocaleString("pl-PL")}
								</div>
							</Link>
						</li>
					))}
			</ul>
		</article>
	);
}
