import { getPost } from "@/app/lib/actions";
import AddComment from "@/app/ui/posts/AddComment";
import Comment from "@/app/ui/posts/Comment";
import Post from "@/app/ui/posts/ForumPost";
import { notFound } from "next/navigation";

export default async function PostPage(props: PageProps<"/posts/[postId]">) {
	const { postId } = await props.params;

	if (/[a-zA-Z]+/.test(postId)) notFound();

	const res = await getPost(+postId);
	console.log(res?.reason);
	if (!res.success) notFound();

	const data = res.data;
	console.log(data);

	return (
		<div className="p-5">
			<Post createdAt={data?.date || ""} title={data?.title || "Tytuł"} username={data?.author || "Autor"}>
				{data?.content}
			</Post>
			<AddComment postId={data?.id}></AddComment>
			{data?.comments?.reverse().map((comment) => {
				return (
					<Comment username={comment.author} createdAt={comment.date} key={comment.id}>
						{comment.content}
					</Comment>
				);
			})}
		</div>
	);
}
