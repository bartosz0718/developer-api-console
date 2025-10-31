import { test, expect } from "@playwright/test"

test.describe("Usage Analytics", () => {
  test.beforeEach(async ({ page }) => {
    // Sign in first
    await page.goto("/")
    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")
    await page.click('button:has-text("Sign In")')
    await page.waitForURL("/dashboard")
  })

  test("should load usage page with stats", async ({ page }) => {
    await page.goto("/usage")

    await expect(page.locator("text=Usage Analytics")).toBeVisible()
    await expect(page.locator("text=Total Requests")).toBeVisible()
    await expect(page.locator("text=Total Errors")).toBeVisible()
    await expect(page.locator("text=Avg Latency")).toBeVisible()
    await expect(page.locator("text=Success Rate")).toBeVisible()
  })

  test("should filter by time range", async ({ page }) => {
    await page.goto("/usage")

    const timeRangeButton = page.locator("button").filter({ hasText: /Last 7 days|Last 14 days|Last 30 days/ })
    await timeRangeButton.click()
    await page.click("text=Last 30 days")

    // Verify page is still visible
    await page.waitForTimeout(500)
    await expect(page.locator("text=Usage Analytics")).toBeVisible()
  })

  test("should navigate between analytics tabs", async ({ page }) => {
    await page.goto("/usage")

    await page.click('button:has-text("Endpoints")')
    await expect(page.locator("text=Top Endpoints by Usage")).toBeVisible()

    await page.click('button:has-text("API Keys")')
    await expect(page.locator("text=API Key Performance")).toBeVisible()

    await page.click('button:has-text("Overview")')
    await expect(page.locator("text=Request Volume")).toBeVisible()
  })

  test("should display endpoint statistics", async ({ page }) => {
    await page.goto("/usage")

    await page.click('button:has-text("Endpoints")')

    await expect(page.locator("text=Top Endpoints by Usage")).toBeVisible()
  })

  test("should display API key performance metrics", async ({ page }) => {
    await page.goto("/usage")

    await page.click('button:has-text("API Keys")')

    await expect(page.locator("text=API Key Performance")).toBeVisible()
  })

  test("should display charts on overview tab", async ({ page }) => {
    await page.goto("/usage")

    await expect(page.locator("text=Request Volume")).toBeVisible()
    await expect(page.locator("text=Success vs Errors")).toBeVisible()
    await expect(page.locator("text=Request vs Error Trends")).toBeVisible()
  })
})
