import { test, expect } from "@playwright/test"

test.describe("API Key Management", () => {
  test.beforeEach(async ({ page }) => {
    // Sign in first
    await page.goto("/")
    await page.fill('input[placeholder="Your name"]', "Test User")
    await page.fill('input[type="email"]', "test@example.com")
    await page.click('button:has-text("Sign In")')
    await page.waitForURL("/dashboard")
  })

  test("should create a new API key with permissions", async ({ page }) => {
    await page.goto("/api-keys")
    await page.click('button:has-text("Create New Key")')

    await page.fill('input[placeholder*="Production"]', "Test API Key")
    await page.click("input[id=read]")
    await page.click("input[id=write]")
    await page.click('button:has-text("Create Key")')

    await expect(page.locator("text=API Key Created")).toBeVisible()
    await expect(page.locator("text=sk_live_")).toBeVisible()
  })

  test("should display API key scopes", async ({ page }) => {
    await page.goto("/api-keys")
    await page.click('button:has-text("Create New Key")')

    await page.fill('input[placeholder*="Production"]', "Scoped Key")
    await page.click("input[id=read]")
    await page.click("input[id=analytics]")
    await page.click('button:has-text("Create Key")')
    await page.click('button:has-text("Close")')

    await expect(page.locator("text=read")).toBeVisible()
    await expect(page.locator("text=analytics")).toBeVisible()
  })

  test("should toggle key visibility", async ({ page }) => {
    await page.goto("/api-keys")
    await page.click('button:has-text("Create New Key")')

    await page.fill('input[placeholder*="Production"]', "Visibility Test")
    await page.click('button:has-text("Create Key")')
    await page.click('button:has-text("Close")')

    const eyeButton = page.locator("button").first()
    await eyeButton.click()

    // Key should now be fully visible
    await expect(page.locator("text=sk_live_")).toBeVisible()
  })

  test("should copy API key to clipboard", async ({ page }) => {
    await page.goto("/api-keys")
    await page.click('button:has-text("Create New Key")')

    await page.fill('input[placeholder*="Production"]', "Copy Test")
    await page.click('button:has-text("Create Key")')

    const copyButton = page.locator('button:has-text("Copy")').first()
    await copyButton.click()

    // Check for success indicator
    await expect(page.locator("text=Copied").first()).toBeVisible()
  })

  test("should revoke an API key", async ({ page }) => {
    await page.goto("/api-keys")

    // Create a key first
    await page.click('button:has-text("Create New Key")')
    await page.fill('input[placeholder*="Production"]', "Key to Revoke")
    await page.click('button:has-text("Create Key")')
    await page.click('button:has-text("Close")')

    // Revoke it
    await page.click('button[title="Revoke key"]')
    await page.click('button:has-text("Revoke")')

    await expect(page.locator("text=Revoked")).toBeVisible()
  })

  test("should filter keys by status", async ({ page }) => {
    await page.goto("/api-keys")

    // Create multiple keys
    for (let i = 0; i < 2; i++) {
      await page.click('button:has-text("Create New Key")')
      await page.fill('input[placeholder*="Production"]', `Filter Test Key ${i}`)
      await page.click('button:has-text("Create Key")')
      await page.click('button:has-text("Close")')
    }

    await page.click('button:has-text("Active")')
    await expect(page.locator("text=Active").first()).toBeVisible()

    await page.click('button:has-text("All Keys")')
    await expect(page.locator("text=Active")).toBeVisible()
  })

  test("should display API key stats", async ({ page }) => {
    await page.goto("/api-keys")

    await expect(page.locator("text=Active Keys")).toBeVisible()
    await expect(page.locator("text=Total Requests")).toBeVisible()
    await expect(page.locator("text=Total Keys")).toBeVisible()
  })

  test("should regenerate an API key", async ({ page }) => {
    await page.goto("/api-keys")

    // Create a key
    await page.click('button:has-text("Create New Key")')
    await page.fill('input[placeholder*="Production"]', "Regenerate Test")
    await page.click('button:has-text("Create Key")')
    await page.click('button:has-text("Close")')

    // Regenerate it
    await page.click('button[title="Regenerate key"]')

    await expect(page.locator("text=API Key Created")).toBeVisible()
  })
})
