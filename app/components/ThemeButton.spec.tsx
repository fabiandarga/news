import { fireEvent, render, screen } from "@testing-library/react"

import ThemeButton from "./ThemeButton"

test('Loads the ThemeButton', async () => {
    render(<ThemeButton />)

    await screen.findByTestId("theme-btn")

    expect(screen.getByTestId("theme-btn")).toMatchSnapshot()
})

test('ThemeButton wechselt theme', async () => {
    render(<ThemeButton />)

    await screen.findByTestId("theme-btn")

    const button = screen.getByTestId("theme-btn")

    expect(button.textContent).toMatch("Dunkel")

    fireEvent.click(button)

    expect(button.textContent).toMatch("Hell")
})