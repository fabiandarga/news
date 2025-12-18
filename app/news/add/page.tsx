"use client";
import { article } from "@/lib/models";
import { useZodForm } from "@/lib/useZodForm";

export default function NewsAddPage() {
    const { handleSubmit, register, formState: {errors, isDirty}, } = useZodForm(article, "/api/news")


    return (
        <main>
            <p>is dirty? {String(isDirty)}</p>
            <form className="max-w-3xl" onSubmit={handleSubmit()}>
                <div className="flex flex-col">
                    <label htmlFor="title">Titel</label>
                    <input {...register("title")}  // <-- NEU
                        type="text" className="border border-gray-700"
                        //value={value}
                        //onChange={(e) => { setValue(e.currentTarget.value) }}
                    />
                    <p>{errors.title?.message}</p>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="content">Inhalt</label>
                    <textarea {...register("content")}  className="border border-gray-700"/>
                    <p>{errors.content?.message}</p>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="category">Kategorie</label>
                    <input type="text" {...register("category")}  className="border border-gray-700"/>
                    <p>{errors.category?.message}</p>
                </div>
                <button type="submit" className="border bg-amber-500 text-white rounded-2xl mt-3">Senden</button>
            </form>
        </main>
    )
}

    /*function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault() // sonst wechselt der Browser die Seite (bzw. reload)
        const data = new FormData(event.currentTarget)
        // console.log("form data", data.values());
        // const validated = article.safeParse(data);
        // console.log(validated)
        // send to API
        fetch("/api/news", { method: "POST", body: data })
    }*/