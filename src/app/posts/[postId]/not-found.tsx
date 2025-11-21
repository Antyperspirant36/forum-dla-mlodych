import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "404 - Page Not Found",
	description: "The page you are looking for does not exist.",
};

export default function NotFound() {
	return (
		<div className="text-center pt-5">
			<h2 className="text-4xl">Nie znaleziono</h2>
			<p className="mb-5">Nie mogliśmy znaleźć danego posta lub jest on niezweryfikowany</p>
			<Link href="/" className="p-3 bg-dark-primary">
				Wróc na stronę główną
			</Link>
		</div>
	);
}
