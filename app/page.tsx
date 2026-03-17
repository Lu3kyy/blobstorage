import UploadButton from "./components/UploadButton";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 p-16">
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
          Blob Storage Example
        </h1>
        <UploadButton />
      </main>
    </div>
  );
}
