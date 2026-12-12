import "./globals.css";

// Fallback for paths the language middleware does not handle.
export default function RootNotFound() {
  return (
    <html lang="de">
      <body className="bg-black text-white min-h-svh flex flex-col items-center justify-center gap-6 font-sans">
        <h1 className="text-4xl font-light">404</h1>
        <a href="/" className="border border-white px-5 py-3 uppercase text-sm tracking-wider">
          Malak Photography
        </a>
      </body>
    </html>
  );
}
