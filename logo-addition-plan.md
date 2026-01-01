# Plan for Adding Logo to Navbar

## Overview
This document outlines the plan for adding the Raul Logo (`public/RaulLogo cropped 1000x1000.png`) to the website's upper left navigation bar, replacing the current text.

## Requirements
- Replace the "Cervera's Construction" text in the navbar with the logo
- Set the logo height to 50px
- Maintain aspect ratio
- Ensure the logo is responsive on both desktop and mobile views

## Implementation Steps

1. **Import the NextJS Image Component**
   - Add an import for `Image` from `next/image` at the top of the `navbar.tsx` file

2. **Replace Text with Logo**
   - Replace the current "Cervera's Construction" text with the logo Image component
   - Set the logo height to 50px
   - Set width to auto to maintain aspect ratio
   - Add appropriate alt text for accessibility

3. **Ensure Mobile Responsiveness**
   - Verify the logo displays correctly on both desktop and mobile views

## Code Changes

The specific changes needed in `components/navbar.tsx`:

```tsx
// Add this import at the top with other imports
import Image from "next/image"

// Replace this code (around line 28-32)
<Link href="/" className="flex items-center gap-2">
  <span className="text-xl font-bold text-black">
    Cervera&apos;s <span className="text-[#FFDD00]">Construction</span>
  </span>
</Link>

// With this new code
<Link href="/" className="flex items-center gap-2">
  <Image 
    src="/RaulLogo cropped 1000x1000.png"
    alt="Cervera's Construction Logo"
    height={50}
    width={0}
    style={{ width: 'auto', height: '50px' }}
    priority
  />
</Link>
```

## Next Steps
- Implement the changes in the `components/navbar.tsx` file
- Test in both desktop and mobile viewports
- Verify that the logo appears correctly and navigation still works as expected