"use client";
import { createComment, ErrorsComment } from "@/app/lib/actions";
import { useState } from "react";

export default function AddComment({ postId }: { postId?: number }) {
	const [open, setOpen] = useState(false);
	const [error, setError] = useState<ErrorsComment | undefined>({});
	return (
		<div>
			<div className="mx-auto max-w-2xl flex">
				<button
					className="ms-auto rounded-2xl shadow-md border border-gray-200 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tertiary/10 transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg p-4 sm:p-5 mb-4 cursor-pointer"
					onClick={() => setOpen(!open)}
				>
					Dodaj komentarz
				</button>
			</div>
			{open && (
				<article
					className={`max-w-2xl mx-auto rounded-2xl shadow-md border border-gray-200 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tertiary/10 transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg p-4 sm:p-5 mb-4`}
				>
					<form
						className="space-y-4"
						action={async function (formData) {
							const returnedData = await createComment(formData, postId);

							if (!returnedData.success) {
								setError(returnedData.errors);
								console.log(returnedData);
								return;
							}

							setError({});
						}}
					>
						<div className="flex flex-col gap-1">
							<label htmlFor="author" className="text-sm font-medium text-light-primary">
								Autor
							</label>
							<input
								type="text"
								name="author"
								id="author"
								className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary/60 transition"
							/>
							<p className={(!error?.author ? "hidden " : "") + "text-light-secondary"}>
								{error?.author}
							</p>
						</div>

						<div className="flex flex-col gap-1">
							<label htmlFor="content" className="text-sm font-medium text-light-primary">
								Zawartość
							</label>
							<textarea
								name="content"
								id="content"
								rows={4}
								className="border border-gray-300 rounded-md px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-light-secondary/60 transition"
							/>
							<p className={(!error?.content ? "hidden " : "") + "text-light-secondary"}>
								{error?.content}
							</p>
						</div>

						<button
							type="submit"
							className="mt-1 w-full sm:w-auto px-5 py-2 rounded-md bg-light-quaternary hover:bg-light-quaternary-darker text-sm font-semibold text-white transition-colors duration-200 cursor-pointer"
						>
							Opublikuj
						</button>
					</form>
				</article>
			)}
		</div>
	);
}
