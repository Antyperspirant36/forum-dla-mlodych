"use server";
import z from "zod";
import { prisma } from "./prisma";
import { Post } from "../generated/prisma-client";

export enum ReasonFalse {
	Not_Found,
	Not_Published,
	Connection_Error,
}

export interface ErrorsPost {
	author?: string[] | undefined;
	title?: string[] | undefined;
	content?: string[] | undefined;
	date?: string[] | undefined;
}

export interface CreatePostReturnData {
	success: boolean;
	errors?: ErrorsPost;
	postId?: number;
}

export interface GetReturnData {
	success: boolean;
	reason?: ReasonFalse;
	data?: {
		author: string;
		title: string;
		content: string;
		date: Date;
		id: number;
		published: boolean;
		comments?: {
			author: string;
			content: string;
			date: Date;
			id: number;
			published: boolean;
			post_id: number;
		}[];
	};
}

const validatedForm = z.object({
	author: z
		.string()
		.min(3, "Pseudonim jest wymagany (3 - 32 znaków)")
		.max(32, "Pseudonim jest wymagany (3 - 32 znaków)"),
	title: z.string().min(3, "Tytuł jest wymagany (3 - 32 znaków)").max(32, "Tytuł jest wymagany (3 - 32 znaków)"),
	content: z
		.string()
		.min(16, "Zawartość jest wymagana (8 - 512 znaków)")
		.max(512, "Zawartość jest wymagana (8 - 512 znaków)"),
	date: z.date(),
});

export async function createPost(formData: FormData): Promise<CreatePostReturnData> {
	const rawFormData = {
		author: formData.get("author"),
		title: formData.get("title"),
		content: formData.get("content"),
		date: new Date(),
	};

	const parsedForm = validatedForm.safeParse(rawFormData);
	parsedForm.error;
	if (!parsedForm.success) {
		return {
			success: false,
			errors: parsedForm.error.flatten().fieldErrors,
		};
	}

	const parsedData = parsedForm.data;
	const data = await prisma.post.create({
		data: {
			title: parsedData.title,
			content: parsedData.content,
			published: false,
			date: parsedData.date,
			author: parsedData.author,
		},
	});

	return { success: true, postId: data.id };
}

export async function getPost(id: number): Promise<GetReturnData> {
	try {
		const data = await prisma.post.findFirst({
			where: {
				id: id,
			},
			select: {
				id: true,
				title: true,
				date: true,
				author: true,
				content: true,
				published: true,
				comments: {
					where: {
						post_id: id,
						published: true,
					},
				},
			},
		});
		if (!data || !data.published)
			return {
				success: false,
				reason: data ? ReasonFalse.Not_Published : ReasonFalse.Not_Found,
			};

		return {
			success: true,
			data: data,
		};
	} catch (e) {
		return {
			success: false,
			reason: ReasonFalse.Connection_Error,
		};
	}
}

export async function getMyPostTitles(idList: Array<number>) {
	const dataArray = await prisma.post.findMany({
		where: {
			id: {
				in: idList,
			},
			published: true,
		},
		select: {
			title: true,
			id: true,
			date: true,
		},
	});

	return dataArray;
}

export async function getPostTitles() {
	const data = prisma.post.findMany({
		select: {
			id: true,
			title: true,
			date: true,
		},
		where: {
			published: true,
		},
	});
	return data;
}

export interface ErrorsComment {
	author?: string[] | undefined;
	content?: string[] | undefined;
	date?: string[] | undefined;
}

interface CreateCommentReturnData {
	success: boolean;
	errors?: ErrorsComment;
	commentId?: number;
}

const validatedComment = z.object({
	author: z.string().min(3, "Pseudonim jest wymagany (więcej niż 3 litery)"),
	content: z
		.string()
		.min(8, "Zawartość jest wymagana (8 - 256 znaków)")
		.max(256, "Zawartość jest wymagana (8 - 256 znaków)"),
	date: z.date(),
});

export async function createComment(formData: FormData, postId: number = 0): Promise<CreateCommentReturnData> {
	const rawFormData = {
		author: formData.get("author"),
		content: formData.get("content"),
		date: new Date(),
	};

	const parsedComment = validatedComment.safeParse(rawFormData);
	parsedComment.error;
	if (!parsedComment.success) {
		return {
			success: false,
			errors: parsedComment.error.flatten().fieldErrors,
		};
	}

	const parsedData = parsedComment.data;
	const data = await prisma.comment.create({
		data: {
			content: parsedData.content,
			published: false,
			date: parsedData.date,
			author: parsedData.author,
			post_id: postId,
		},
	});

	return { success: true, commentId: data.id };
}
