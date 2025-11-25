"use client";

import { redirect } from "next/navigation";
import { useState } from "react";
import { createPost, ErrorsPost } from "@/app/lib/actions";

export default function CreatePostForm() {
	const [errors, setErrors] = useState<ErrorsPost | undefined>({});
	const [disabled, setDisabled] = useState(false);
	return (
		<article className="max-w-2xl mx-auto rounded-2xl shadow-md border border-gray-200 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tertiary/10 transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg p-5 mb-4 mt-5">
			<form
				className="space-y-4"
				onSubmit={async (e) => {
					e.preventDefault();
					setDisabled(true);

					const formData = new FormData(e.currentTarget);
					const returnedData = await createPost(formData);

					if (!returnedData.success) {
						setErrors(returnedData.errors);
						setDisabled(false);
						return;
					}

					const myPosts = JSON.parse(localStorage.getItem("myPosts") ?? "[]");
					localStorage.setItem("myPosts", JSON.stringify([...myPosts, returnedData.postId]));

					setErrors({});
					setTimeout(() => redirect(`/`), 3000);
				}}
			>
				<div className="flex flex-col gap-1">
					<label htmlFor="author" className="text-sm font-medium text-light-primary">
						Użytkownik:
					</label>
					<input
						type="text"
						id="author"
						name="author"
						maxLength={18}
						autoComplete="username"
						className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary/60 transition"
						placeholder="Jak się nazywasz?"
					/>
					{errors?.author && <p className="text-xs text-light-secondary">{errors?.author}</p>}
				</div>

				<div className="flex flex-col gap-1">
					<label htmlFor="title" className="text-sm font-medium text-light-primary">
						Tytuł Posta:
					</label>
					<input
						type="text"
						id="title"
						name="title"
						autoComplete="off"
						className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-light-secondary/60 transition"
						placeholder="O czym chcesz napisać?"
					/>
					{errors?.title && <p className="text-xs text-light-secondary">{errors.title}</p>}
				</div>

				<div className="flex flex-col gap-1">
					<label htmlFor="content" className="text-sm font-medium text-light-primary">
						Treść:
					</label>
					<textarea
						id="content"
						name="content"
						rows={10}
						autoComplete="off"
						className="border border-gray-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-light-quaternary/60 transition"
						placeholder="Napisz coś interesującego..."
					/>
					{errors?.content && <p className="text-xs text-light-secondary">{errors.content}</p>}
				</div>

				<button
					type="submit"
					className="mt-2 w-full sm:w-auto px-6 py-2 rounded-md bg-light-quaternary hover:bg-light-quaternary-darker text-sm font-semibold text-white transition-colors duration-200 cursor-pointer"
					disabled={disabled}
				>
					Zatwierdź
				</button>
			</form>
		</article>
	);
}
