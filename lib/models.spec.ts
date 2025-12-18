import { article } from "./models"

test("Teste leeres Article Model", () => {
    const data = {

    }

    const result = article.safeParse(data);

    expect(result.success).toBeFalsy()
})

test("Teste Article Model", () => {
    const data = {
        title: "testytesty",
        content: "hallo test",
        category: "test"
    }

    const result = article.safeParse(data);

    expect(result.success).toBeTruthy()
})