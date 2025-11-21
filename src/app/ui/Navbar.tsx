"use client";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEventHandler, ReactNode, useEffect, useState } from "react";

export default function Navbar() {
	const [open, setOpen] = useState(false);

	const links = [
		{ href: "/posts", text: "Posty" },
		{ href: "/tags", text: "Tagi" },
		{ href: "/myposts", text: "Moje posty" },
		{ href: "/createPost", text: "Utwórz post" },
	];

	return (
		<nav className="bg-light-primary shadow-md w-full">
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<Link href="/" className="text-2xl font-bold">
						<Image src={"/fdm_logo.svg"} width={50} height={32} alt="Logo forum" />
					</Link>

					<div className="hidden md:flex items-center gap-6">
						{links.map((link) => (
							<LinkElement href={link.href} key={link.href}>
								{link.text}
							</LinkElement>
						))}
					</div>

					{/* Mobile menu open/close button */}
					<button
						className="md:hidden p-2 rounded hover:bg-light-primary-darker cursor-pointer"
						onClick={() => setOpen(!open)}
					>
						<X className={(open ? "rotate-180 " : "-rotate-45 ") + "duration-200"} />
					</button>
				</div>
			</div>

			{/* Mobile Dropdown */}
			{open && (
				<div className={"md:hidden bg-light-primary shadow-inner"}>
					{links.map((link) => (
						<LinkElement key={link.href} href={link.href} small={true} onClick={() => setOpen(false)}>
							{link.text}
						</LinkElement>
					))}
				</div>
			)}
		</nav>
	);
}

function LinkElement({
	children,
	href,
	className,
	small = false,
	onClick,
}: {
	href: string;
	children: string | ReactNode;
	className?: String;
	small?: Boolean;
	onClick?: MouseEventHandler;
}): ReactNode {
	const pathname = usePathname();
	const [clientPathname, setClientPathname] = useState(pathname);

	useEffect(() => {
		setClientPathname(pathname);
	}, [pathname]);

	return (
		<Link
			href={href}
			className={
				(small ? "block px-4 py-2 border-b hover:bg-light-primary-darker " : "hover:text-dark-primary ") +
				className +
				(clientPathname === href ? " text-light-secondary " : " ")
			}
			onClick={onClick}
		>
			{children}
		</Link>
	);
}
