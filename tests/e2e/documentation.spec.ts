import { test, expect } from "@playwright/test"

test.describe("Documentation & Quickstart", () => {
  test.beforeEach(async ({ page }) => {
    // Sign in first
    await page.goto("/")
    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")
    await page.click('button:has-text("Sign In")')
    await page.waitForURL("/dashboard")
  })

  test("should load documentation page", async ({ page }) => {
    await page.goto("/docs")

    await expect(page.locator("text=Documentation & API Reference")).toBeVisible()
  })

  test("should navigate between documentation tabs", async ({ page }) => {
    await page.goto("/docs")

    await page.click('button:has-text("Quickstart")')
    await expect(page.locator("text=Quick Start Guide")).toBeVisible()

    await page.click('button:has-text("Auth")')
    await expect(page.locator("text=Authentication Methods")).toBeVisible()

    await page.click('button:has-text("Reference")')
    await expect(page.locator("text=API Endpoints")).toBeVisible()

    await page.click('button:has-text("Errors")')
    await expect(page.locator("text=Error Codes")).toBeVisible()
  })

  test("should display quickstart steps", async ({ page }) => {
    await page.goto("/docs")

    await page.click('button:has-text("Quickstart")')

    await expect(page.locator("text=Create an API Key")).toBeVisible()
    await expect(page.locator("text=Choose Your Language")).toBeVisible()
    await expect(page.locator("text=Handle Responses")).toBeVisible()
  })

  test("should display code examples", async ({ page }) => {
    await page.goto("/docs")

    await page.click('button:has-text("Quickstart")')

    await expect(page.locator("text=cURL")).toBeVisible()
    await expect(page.locator("text=JavaScript")).toBeVisible()
    await expect(page.locator("text=Python")).toBeVisible()
  })

  test("should copy code examples", async ({ page }) => {
    await page.goto("/docs")

    await page.click('button:has-text("Quickstart")')

    // Find and click copy button
    const copyButton = page.locator('button:has-text("Copy")').first()
    await copyButton.click()

    // Verify success state
    await expect(page.locator("svg")).toBeVisible()
  })

  test("should display API reference", async ({ page }) => {
    await page.goto("/docs")

    await page.click('button:has-text("Reference")')

    await expect(page.locator("text=GET")).toBeVisible()
    await expect(page.locator("text=POST")).toBeVisible()
    await expect(page.locator("text=/api/")).toBeVisible()
  })
})
