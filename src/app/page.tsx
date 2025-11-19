import Comment from "./ui/posts/Comment";
import Post from "./ui/posts/ForumPost";

export default function Home() {
	return (
		<div className="">
			<h2 className="text-xl">Od młodych</h2>
			<h1 className="text-4xl">Forum dla młodych</h1>
			<Post title="Tytuł" username="Autor" createdAt="2025-03-25">
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic voluptas accusantium repellendus accusamus
				maxime, repellat et velit ratione harum unde cumque eaque totam magnam quam, sit modi aperiam dolorum?
				Nemo!
			</Post>
			<Comment username="Autor" createdAt="2025-03-26">
				Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum eveniet aliquid deleniti mollitia
				corporis quisquam architecto omnis ad, quam id dolorem natus vero sint fuga praesentium laboriosam
				possimus. Facere, tempora.
			</Comment>
		</div>
	);
}
