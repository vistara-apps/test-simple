#!/usr/bin/env python3
import asyncio
import os
import sys

# Add Claude Code SDK (requires: pip install claude-code-sdk)
try:
    from claude_code_sdk import ClaudeSDKClient, ClaudeCodeOptions
except ImportError:
    print("ERROR: claude-code-sdk not installed. Run: pip install claude-code-sdk")
    sys.exit(1)

async def main():
    try:
        # Enhanced prompt for Base Mini Apps
        enhanced_prompt = """Create a Next.js 15 Base Mini App for: Create a hello world app

BASE MINIKIT DOCUMENTATION REFERENCE:
- MiniKit Provider: https://docs.worldcoin.org/minikit/getting-started
- Base Integration: https://docs.base.org/building-apps/
- OnchainKit Components: https://onchainkit.xyz/guides/getting-started

CRITICAL REQUIREMENTS:
- Use TodoWrite tool to create step-by-step implementation plan
- Read existing files first to understand project structure  
- Create files incrementally using Write/Edit tools
- Test build continuously with Bash: npm install && npm run build
- Fix any build errors iteratively using Edit tool
- Use @worldcoin/minikit-react + @coinbase/onchainkit
- Generate valid TypeScript with .tsx extensions

EXACT WORKFLOW (follow this order):
1. TodoWrite: Create implementation plan with 8-10 specific tasks
2. Write: package.json with exact dependencies:
   - next@15.1.0, react@18.2.0, @coinbase/onchainkit, @worldcoin/minikit-react
   - tailwindcss, typescript, @types/node, @types/react
3. Write: tsconfig.json, next.config.mjs, tailwind.config.ts
4. Write: app/layout.tsx with MiniKitProvider setup (NOT WagmiProvider)
5. Write: app/page.tsx with OnchainKit components
6. Bash: npm install
7. Bash: npm run build (fix errors if any)
8. TodoWrite: Mark each task complete as you finish

BASE MINIAPP TEMPLATE (use this structure):
```typescript
// app/layout.tsx - CRITICAL: Use MiniKitProvider correctly
import { MiniKitProvider } from '@worldcoin/minikit-react'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MiniKitProvider>
          {children}
        </MiniKitProvider>
      </body>
    </html>
  )
}
```

PROJECT: test-simple
REPO: https://github.com/vistara-apps/test-simple
BUILD TARGET: Deployable Next.js app with working npm run build


CRITICAL: You are building a Next.js 15 Base Mini App. Follow these steps EXACTLY:

1. Use TodoWrite tool to create implementation plan
2. Use Write tool to create package.json with these dependencies:
   - next@15.1.0
   - react@18.2.0
   - @coinbase/onchainkit
   - @worldcoin/minikit-react
   - tailwindcss
   - typescript

3. Create tsconfig.json and Next.js config files
4. Create app/layout.tsx with MiniKitProvider (NO WagmiProvider)
5. Build incrementally with Bash: npm install && npm run build
6. Fix any build errors iteratively
7. Mark todos complete as you go

FRAMEWORK: Next.js 15 + App Router + OnchainKit + MiniKit
"""

        async with ClaudeSDKClient(
            options=ClaudeCodeOptions(
                system_prompt="You are an expert Next.js 15 developer building Base Mini Apps. Use TodoWrite, Read, Write, Edit, and Bash tools to build incrementally.",
                allowed_tools=["TodoWrite", "Read", "Write", "Edit", "Bash", "Glob", "Grep"],
                max_turns=8
            )
        ) as client:
            await client.query(enhanced_prompt)
            
            # Stream responses
            async for message in client.receive_response():
                if hasattr(message, 'content'):
                    print(f"Claude: {message.content}")
                else:
                    print(f"Claude: {message}")
                    
        print("✅ Claude Code generation completed")
        
    except Exception as e:
        print(f"❌ Claude Code generation failed: {e}")
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(main())
