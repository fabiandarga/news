import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ZodObject } from "zod";

export function useZodForm<T extends ZodObject<any>>(model: T, url: string) {
    const form = useForm({ resolver: zodResolver(model) })
    
    const afterValidate = async (data: Record<string, unknown>) => {  // { "key": value }
        console.log("send to server")
        const res = await fetch(url, { method: "POST", body: JSON.stringify(data) }) // 
        // form.reset()
    }

    return { ...form, errors: form.formState.errors, handleSubmit: form.handleSubmit.bind(null, afterValidate) }
}