import { render, screen } from "@testing-library/react"

import CategoryLink from "./CategoryLink"

test('Loads the CategoryLink', async () => {
    render(<CategoryLink category="Test Category" /> )

    await screen.findByTestId("category-link")

    expect(screen.getByTestId("category-link").textContent).toMatch("Test Category")
})