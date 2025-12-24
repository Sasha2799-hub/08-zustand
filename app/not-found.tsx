import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | NoteHub",
  description: "The page doen't exist",
  openGraph: {
    title: "Page not found | NoteHub",
    description: "The page doen't exist",
    url: "https://07-routing-nextjs-vert-nine.vercel.app/",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
      },
    ],
  },
};


export default function NotFound (){
  return (
    <div> 
      <h1>404 - Page not found</h1>
      <p>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
};
