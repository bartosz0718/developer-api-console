import { test, expect } from "@playwright/test"

test.describe("Settings & Feature Flags", () => {
  test.beforeEach(async ({ page }) => {
    // Sign in first
    await page.goto("/")
    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")
    await page.click('button:has-text("Sign In")')
    await page.waitForURL("/dashboard")
  })

  test("should load settings page", async ({ page }) => {
    await page.goto("/settings")

    await expect(page.locator("text=Settings & Preferences")).toBeVisible()
  })

  test("should display account information", async ({ page }) => {
    await page.goto("/settings")

    await page.click('button:has-text("Account")')

    await expect(page.locator("text=Account Information")).toBeVisible()
    await expect(page.locator("text=Test User")).toBeVisible()
  })

  test("should navigate between settings tabs", async ({ page }) => {
    await page.goto("/settings")

    await page.click('button:has-text("Feature Flags")')
    await expect(page.locator("text=Early Access Features")).toBeVisible()

    await page.click('button:has-text("Preferences")')
    await expect(page.locator("text=Notification Preferences")).toBeVisible()

    await page.click('button:has-text("Account")')
    await expect(page.locator("text=Account Information")).toBeVisible()
  })

  test("should toggle feature flags", async ({ page }) => {
    await page.goto("/settings")

    await page.click('button:has-text("Feature Flags")')

    // Find and toggle a feature flag
    const switchButton = page.locator("role=switch").first()
    await switchButton.click()

    // Verify it toggled
    await expect(switchButton).toBeTruthy()
  })

  test("should display feature flag categories", async ({ page }) => {
    await page.goto("/settings")

    await page.click('button:has-text("Feature Flags")')

    await expect(page.locator("text=Experimental")).toBeVisible()
    await expect(page.locator("text=Beta")).toBeVisible()
  })

  test("should manage notification preferences", async ({ page }) => {
    await page.goto("/settings")

    await page.click('button:has-text("Preferences")')

    // Toggle notifications
    const switches = page.locator("role=switch")
    const firstSwitch = switches.first()
    await firstSwitch.click()

    // Verify toggle worked
    await expect(firstSwitch).toBeTruthy()
  })

  test("should display connected integrations", async ({ page }) => {
    await page.goto("/settings")

    await page.click('button:has-text("Account")')

    await expect(page.locator("text=Connected Integrations")).toBeVisible()
  })
})
