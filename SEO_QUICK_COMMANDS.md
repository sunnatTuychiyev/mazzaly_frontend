# SEO Local Testing - Quick Commands

## 🚀 Quick Start (Copy & Paste)

### **Step 1: Start Dev Server**

```bash
cd c:\Users\IRODA\Desktop\mazzaly_frontend-demo
bun dev
# Wait for: "Local: http://localhost:8080"
```

### **Step 2: Open in Browser**

```
Go to: http://localhost:8080
```

### **Step 3: Test Meta Tags**

```
1. Right-click page
2. Click "View Page Source"
3. Press Ctrl+F
4. Search for: <title>
5. You should see: "Healthy Recipes & Meal Planning | Mazzaly"
```

---

## 🔧 Testing Commands

### **Check Meta Tags**

```bash
# In terminal (new window):
curl -s http://localhost:8080 | grep -i "meta"
```

### **Check Title Tag**

```bash
curl -s http://localhost:8080 | grep -i "<title>"
```

### **Check Open Graph Tags**

```bash
curl -s http://localhost:8080 | grep -i "og:"
```

### **Check Twitter Tags**

```bash
curl -s http://localhost:8080 | grep -i "twitter:"
```

### **Check JSON-LD Schema**

```bash
curl -s http://localhost:8080 | grep -i "application/ld+json" -A 5
```

### **Check Robots.txt**

```bash
curl -s http://localhost:8080/robots.txt
```

### **Check Sitemap.xml**

```bash
curl -s http://localhost:8080/sitemap.xml
```

### **Get All Head Tags**

```bash
curl -s http://localhost:8080 | sed -n '/<head>/,/<\/head>/p'
```

---

## 🧪 Browser Testing

### **Using DevTools**

```
1. Open: http://localhost:8080
2. Press: F12 (or Ctrl+Shift+I)
3. Go to: Elements/Inspector tab
4. Find: <head> section
5. Look for: <title>, <meta>, <script> tags
```

### **Using View Page Source**

```
1. Open: http://localhost:8080
2. Right-click → View Page Source
3. Press: Ctrl+F to search
4. Search for: "og:title", "description", etc.
```

### **Test Different Pages**

```
http://localhost:8080/          # Home page
http://localhost:8080/recipe/1  # Recipe page (if available)
http://localhost:8080/expert/1  # Expert page (if available)
```

### **Mobile Responsive Test**

```
1. Open: http://localhost:8080
2. Press: F12
3. Click: Device toggle (📱 icon)
4. Select: iPhone / Android / Tablet
5. Check: Layout responsive, text readable
```

---

## 📊 Schema Validation (Step by Step)

### **Option 1: Using Schema Validator Website**

```
1. Open: http://localhost:8080
2. Right-click → View Page Source
3. Press: Ctrl+A (Select all)
4. Press: Ctrl+C (Copy)
5. Open: https://validator.schema.org/
6. Click: "Paste markup" tab
7. Paste: Your copied HTML (Ctrl+V)
8. Click: "Validate"
9. Check: All green checkmarks
```

### **Option 2: Using Command Line**

```bash
# Save homepage HTML to file
curl -s http://localhost:8080 > homepage.html

# View the file
cat homepage.html

# Or just show the head section
curl -s http://localhost:8080 | sed -n '/<head>/,/<\/head>/p'
```

---

## ✅ Complete Testing Checklist

### **Before Deployment - Do This on Localhost**

```bash
# 1. Start server
bun dev

# 2. Check meta tags
curl -s http://localhost:8080 | grep -i "<title>"
curl -s http://localhost:8080 | grep -i "meta name=\"description\""

# 3. Check schema
curl -s http://localhost:8080 | grep -i "application/ld+json"

# 4. Check robots
curl -s http://localhost:8080/robots.txt

# 5. Check sitemap
curl -s http://localhost:8080/sitemap.xml

# 6. Test mobile responsive
# → Open http://localhost:8080
# → Press F12
# → Toggle device mode
# → Check responsiveness

# 7. Check different pages
# → Test: http://localhost:8080/
# → Test: http://localhost:8080/recipe/1 (if exists)
# → Test: http://localhost:8080/expert/1 (if exists)

# 8. Validate schema online
# → Copy HTML from View Page Source
# → Go to https://validator.schema.org/
# → Paste & validate
```

---

## 🎯 What Each Test Checks

| Test            | What to Look For                      | Expected Result           |
| --------------- | ------------------------------------- | ------------------------- |
| **Title Tag**   | `<title>Your Title</title>`           | Should be unique per page |
| **Description** | `<meta name="description"...>`        | 150-160 characters        |
| **OG Tags**     | `<meta property="og:title"...>`       | All present for sharing   |
| **Schema**      | `<script type="application/ld+json">` | Valid JSON structure      |
| **Robots.txt**  | `User-agent: *`                       | Shows crawl rules         |
| **Sitemap**     | `<?xml version="1.0"?>`               | Valid XML format          |
| **Responsive**  | Viewport in DevTools                  | Works on all devices      |

---

## 🐛 Troubleshooting

### **Issue: 404 on Robots.txt**

```bash
# Check if public/robots.txt exists
ls -la public/robots.txt

# If missing, it's in our guide - create it
```

### **Issue: 404 on Sitemap.xml**

```bash
# Check if public/sitemap.xml exists
ls -la public/sitemap.xml

# If missing, it's in our guide - create it
```

### **Issue: Meta Tags Not Showing**

```bash
# Make sure you're viewing Page Source, not DevTools
# 1. Right-click page
# 2. Click "View Page Source" (not "Inspect Element")
# 3. Press Ctrl+F
# 4. Search for: "<meta name="
```

### **Issue: Schema Shows Error**

```bash
# Validate with Schema Validator
# 1. Copy full page HTML
# 2. Go to: https://validator.schema.org/
# 3. Paste in "Paste markup" tab
# 4. Check error messages
# 5. Fix in your code
```

### **Issue: Dev Server Won't Start**

```bash
# Try these:
bun dev          # If first time
npm run dev      # If bun not working
yarn dev         # If yarn installed

# Check port conflicts:
# If port 8080 in use, try:
# Edit vite.config.ts and change port

# Or kill existing process:
# Windows: netstat -ano | findstr :8080
# Then: taskkill /PID <PID> /F
```

---

## 📱 Mobile Testing Steps

```
1. Open: http://localhost:8080
2. Press: F12
3. Look for: 📱 Device toggle icon (or Ctrl+Shift+M)
4. Click: Device toggle
5. Select: iPhone 12 / 13 / 14
6. Check:
   - Layout looks good
   - Text is readable
   - Images display
   - No horizontal scrolling
   - Buttons clickable

7. Repeat with:
   - Android devices
   - iPad
   - Different screen sizes
```

---

## 🔍 SEO Meta Tags Quick Check

### **What to Search For in Page Source**

```html
<!-- Copy your page source and search for these: -->

<!-- 1. Title (Should be unique per page) -->
<title>Page Title | Mazzaly</title>

<!-- 2. Description (150-160 chars) -->
<meta name="description" content="..." />

<!-- 3. Keywords -->
<meta name="keywords" content="..." />

<!-- 4. Open Graph (Facebook) -->
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />

<!-- 5. Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="..." />
<meta name="twitter:description" content="..." />

<!-- 6. Canonical (if duplicate pages exist) -->
<link rel="canonical" href="https://..." />

<!-- 7. JSON-LD Schema -->
<script type="application/ld+json">
  {...schema data...}
</script>
```

---

## 🚀 Full Testing Workflow (Copy & Paste)

```bash
#!/bin/bash
# Save this as test.sh and run: bash test.sh

echo "🚀 Starting SEO Local Testing..."
echo ""

# Start dev server
echo "1️⃣  Starting dev server..."
bun dev &
SERVER_PID=$!

# Wait for server to start
sleep 3

# Test meta tags
echo ""
echo "2️⃣  Checking meta tags..."
curl -s http://localhost:8080 | grep -i "<title>"
echo ""

# Test schema
echo "3️⃣  Checking schema..."
curl -s http://localhost:8080 | grep -i "application/ld+json" | head -1
echo ""

# Test robots
echo "4️⃣  Checking robots.txt..."
curl -s http://localhost:8080/robots.txt | head -3
echo ""

# Test sitemap
echo "5️⃣  Checking sitemap.xml..."
curl -s http://localhost:8080/sitemap.xml | head -3
echo ""

echo "✅ Testing complete!"
echo ""
echo "📋 Next steps:"
echo "1. Open http://localhost:8080 in browser"
echo "2. Right-click → View Page Source"
echo "3. Check meta tags are present"
echo "4. Press F12 for DevTools mobile testing"
echo "5. Go to https://validator.schema.org/ to validate schema"

# Keep server running
wait $SERVER_PID
```

---

## 📝 Testing Checklist (Print This)

```
SEO LOCALHOST TESTING CHECKLIST
═══════════════════════════════

PRE-TEST:
□ Dev server started: bun dev
□ Browser opened: http://localhost:8080
□ Page loads without errors

META TAGS:
□ <title> present and unique
□ <meta description> present
□ <meta keywords> present
□ <meta property="og:title"> present
□ <meta property="og:image"> present
□ <meta name="twitter:card"> present

SCHEMA:
□ JSON-LD script present
□ Schema is valid (validate online)
□ All required fields populated

FILES:
□ robots.txt accessible (http://localhost:8080/robots.txt)
□ sitemap.xml accessible (http://localhost:8080/sitemap.xml)
□ No 404 errors

RESPONSIVE:
□ Mobile layout works (F12 device toggle)
□ Tablet layout works
□ Desktop layout works
□ No horizontal scrolling

DIFFERENT PAGES:
□ Home page: http://localhost:8080/
□ Recipe page: http://localhost:8080/recipe/1
□ Expert page: http://localhost:8080/expert/1
□ Search page: http://localhost:8080/search-by-ingredients

READY TO DEPLOY:
□ All tests passed
□ Build successful: bun build
□ No console errors
□ All meta tags verified
```

---

## 🎯 Summary

### **To Test SEO Locally:**

1. `bun dev` - Start dev server
2. Open `http://localhost:8080` - View in browser
3. Right-click → View Page Source - See meta tags
4. Use curl commands above - Verify content
5. Press F12 - Test mobile responsiveness
6. Visit https://validator.schema.org/ - Validate schemas

### **What You Can Test:**

✅ Meta tags
✅ Schema markup
✅ Robots.txt
✅ Sitemap
✅ Mobile responsiveness
✅ Page structure

### **What You Can't Test (Need Live Server):**

❌ Google Search Console
❌ Search rankings
❌ Google mobile-friendly test
❌ Indexation status

---

**Happy Testing! 🧪**
