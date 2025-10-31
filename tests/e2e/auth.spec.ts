import { test, expect } from "@playwright/test"

test.describe("Authentication Flow", () => {
  test("should sign in successfully", async ({ page }) => {
    await page.goto("/")

    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")

    await page.click('button:has-text("Sign In")')

    await expect(page).toHaveURL("/dashboard")
    await expect(page.locator("text=Test User")).toBeVisible()
  })

  test("should show error with empty fields", async ({ page }) => {
    await page.goto("/")

    const signInButton = page.locator('button:has-text("Sign In")')
    await expect(signInButton).toBeDisabled()
  })

  test("should logout successfully", async ({ page }) => {
    await page.goto("/")

    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")
    await page.click('button:has-text("Sign In")')

    await page.click("button:has-text('Test User')")
    await page.click("text=Logout")

    await expect(page).toHaveURL("/")
    await expect(page.locator("text=Sign In")).toBeVisible()
  })

  test("should keep user logged in after page refresh", async ({ page }) => {
    await page.goto("/")

    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")
    await page.click('button:has-text("Sign In")')

    await page.waitForURL("/dashboard")

    // Refresh page
    await page.reload()

    // Should still be logged in
    await expect(page.locator("text=Overview")).toBeVisible()
    await expect(page.locator("text=Test User")).toBeVisible()
  })

  test("should show error with invalid email", async ({ page }) => {
    await page.goto("/")

    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "invalid-email")

    const signInButton = page.locator('button:has-text("Sign In")')
    await expect(signInButton).toBeDisabled()
  })
})
