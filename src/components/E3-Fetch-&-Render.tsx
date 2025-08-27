/*
📝 Exercise 3: Fetch & Render

Build a component PostList that:

Fetches posts from https://jsonplaceholder.typicode.com/posts.

Shows a loading state, then a list of post titles.

Use useEffect and useState with proper TypeScript typing.
*/

async function PostList() {
  const url = "https://jsonplaceholder.typicode.com/posts";

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    return (
      <>
        {data.map((post: { id: number; title: string }) => (
          <p key={post.id}>{post.title}</p>
        ))}
      </>
    );
  } catch (error) {
    console.error(error);
    return <>{error}</>;
  }
}

export default function E3() {
  return (
    <>
      <h2>Exercise 3: Fetch & Render</h2>
      <PostList />
    </>
  );
}
