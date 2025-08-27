import Image from "next/image";
import styles from "./page.module.css";

import E1 from "@/components/E1-Typing-Props";
import E2 from "@/components/E2-Controlled-Form-Input";
import E3 from "@/components/E3-Fetch-&-Render";

export default function Home() {
  return (
    <>
      <h1>Home</h1>
      <E1 />
      <E2 />
      <E3 />
    </>
  );
}
