/*
📝 Exercise 2: Controlled Form Component

Create a LoginForm component with:

Two controlled inputs: email and password.

A button that calls onSubmit(email, password).

Type the onSubmit prop properly.
*/

"use client";

import { FormEvent } from "react";

function LoginForm() {
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    console.log("Form submitted.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email: </label>
        <input type="text" id="email" name="email" />
      </div>

      <div>
        <label htmlFor="password">Password: </label>
        <input type="password" id="password" name="password" />
      </div>

      <button type="submit">Login</button>
    </form>
  );
}

export default function E2() {
  return (
    <>
      <h2>Exercise 2</h2>
      <LoginForm />
    </>
  );
}
