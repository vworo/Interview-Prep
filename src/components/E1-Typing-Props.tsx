/*
📝 Exercise 1: Typing Props

Write a functional component UserCard in TypeScript that:

Accepts props:

interface User {
  id: number;
  name: string;
  email: string;
  isAdmin?: boolean;
}


Renders the user’s name and email.

If isAdmin is true, shows a badge "Admin".
*/

interface User {
  id: number;
  name: string;
  email: string;
  isAdmin?: boolean;
}

function UserCard({ id, name, email, isAdmin }: User) {
  return (
    <>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      {isAdmin ? <p style={{ fontWeight: "bold" }}>Admin</p> : null}
    </>
  );
}

export default function E1() {
  return (
    <>
      <h2>Exercise 1: Typing Props</h2>
      <UserCard id={1} name="John" email="john@test.com" isAdmin={true} />
      <UserCard id={2} name="Jane" email="jane@test.com" isAdmin={false} />
    </>
  );
}
