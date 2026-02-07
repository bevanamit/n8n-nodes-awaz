# Deploying Awaz Node to Local n8n

Your Awaz node package is now built and ready to deploy to your local n8n instance.

## Build Output Location
```
d:\personal\projects\n8n_projects\awaaz\dist
```

## Installation Methods

### Option 1: Install from Local Path (Recommended for Development)

1. Stop your n8n instance if it's running
2. Navigate to your n8n installation directory
3. Run:
```bash
npm install d:\personal\projects\n8n_projects\awaaz
```

4. Restart n8n

### Option 2: Install from Package File

1. Pack the node:
```bash
cd d:\personal\projects\n8n_projects\awaaz
npm pack
```

2. This creates a `.tgz` file that you can then install:
```bash
npm install ./bevanamit-n8n-nodes-awaz-1.0.0.tgz
```

3. Restart n8n

### Option 3: Copy to n8n Custom Extensions Directory

If you have a custom extensions directory configured:

1. Copy the entire `dist` folder to your n8n custom nodes directory
2. Restart n8n

## Verifying Installation

After installation and restart, you should see:

- **Awaz** node available in the node library (in the Transform group)
- **Awaz API** credential type available in the credentials list

## Configuration

To use the Awaz node:

1. Create a new workflow
2. Add an Awaz node
3. Create new credentials:
   - Credential Name: Awaz API (or any name you prefer)
   - API Key: Enter your API key from https://app.awaz.ai/settings#integrations
4. Select your credential in the node
5. Configure the resource and operation you want to use

## Troubleshooting

**Node doesn't appear after installation:**
- Make sure you restarted n8n completely
- Check n8n logs for any loading errors
- Verify the dist folder contains all necessary files:
  - dist/index.js
  - dist/nodes/Awaz/Awaz.node.js
  - dist/nodes/Awaz/Awaz.credentials.js
  - SVG icon files

**Authentication errors:**
- Verify your API key is correct
- Check that the API key has proper permissions
- Ensure you're using the correct endpoint (https://api.awaz.ai/v1)

## Development Workflow

For ongoing development:

1. Make changes to TypeScript files in `src/`
2. Run `npm run build` to recompile
3. Restart n8n to load the updated version
4. Or use `npm run dev` for watch mode during development

## Build Commands

```bash
npm run build      # Compile TypeScript and copy assets
npm run dev        # Watch mode for development
npm run lint       # Check code style
npm run lintfix    # Fix code style issues
npm run test       # Run tests
```

## Package Information

- **Name**: @bevanamit/n8n-nodes-awaz
- **Version**: 1.0.0
- **Main Entry**: dist/index.js

## Files Included

- `dist/index.js` - Main entry point
- `dist/nodes/Awaz/Awaz.node.js` - Node definition
- `dist/nodes/Awaz/Awaz.credentials.js` - Credentials definition
- `dist/nodes/Awaz/GenericFunctions.js` - API request helpers
- SVG icon files for UI
