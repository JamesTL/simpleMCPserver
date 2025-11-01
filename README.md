# Simple MCP Weather Server

A **Model Context Protocol (MCP) server** that provides weather information tools for AI assistants. This server integrates with the National Weather Service API to deliver real-time weather alerts and forecasts for US locations.

## 🌤️ Features

- **Weather Alerts**: Get active weather alerts by US state (2-letter codes)
- **Weather Forecasts**: Retrieve detailed forecasts using latitude/longitude coordinates
- **MCP Compatible**: Works with any MCP-compliant AI assistant or client
- **TypeScript**: Built with full type safety and modern ES modules
- **Zero Dependencies**: Lightweight implementation using only essential MCP SDK

## 📦 Installation

### Prerequisites
- Node.js 16+ with ES modules support
- npm or yarn package manager

### Setup
```bash
# Clone the repository
git clone https://github.com/JamesTL/simpleMCPserver.git
cd simpleMCPserver

# Install dependencies
npm install

# Build the project
npm run build
```

## 🚀 Usage

### Running the Server

The MCP server runs via stdio transport and is designed to be used with MCP clients:

```bash
# Build and run
npm run build
node build/index.js
```

When successful, you'll see: `Weather MCP Server running on stdio`

### Integration with Claude Desktop

1. **Locate Claude Desktop's config file:**
   - macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

2. **Add the server configuration:**
```json
{
  "mcpServers": {
    "simplemcpserver": {
      "command": "node",
      "args": ["/path/to/your/simpleMCPserver/build/index.js"]
    }
  }
}
```

3. **Restart Claude Desktop** for changes to take effect

> **Note**: If you experience integration issues with Claude Desktop, see the [official troubleshooting guide](https://modelcontextprotocol.io/docs/develop/build-server#claude-for-desktop-integration-issues).

### VS Code Integration

For development and testing, configure `.vscode/mcp.json`:
```json
{
  "mcpServers": {
    "simplemcpserver": {
      "command": "node",
      "args": ["/Users/jameslove/Documents/2025/AI/MCP server/simpleMCPserver/build/index.js"]
    }
  }
}
```

## 🛠️ Available Tools

### `get_alerts`
Retrieves active weather alerts for a US state.

**Parameters:**
- `state` (string): Two-letter state code (e.g., "CA", "TX", "NY")

**Example Usage:**
```
Get weather alerts for California: get_alerts with state "CA"
```

### `get_forecast`
Gets detailed weather forecast for specific coordinates.

**Parameters:**
- `latitude` (number): Latitude (-90 to 90)
- `longitude` (number): Longitude (-180 to 180)

**Example Usage:**
```
Get forecast for San Francisco: get_forecast with latitude 37.7749, longitude -122.4194
```

## 📁 Project Structure

```
simpleMCPserver/
├── src/
│   └── index.ts          # Main server implementation
├── build/
│   └── index.js          # Compiled JavaScript output
├── .vscode/
│   └── mcp.json         # VS Code MCP configuration
├── package.json         # Project configuration
├── tsconfig.json        # TypeScript configuration
└── README.md           # This file
```

## 🔧 Development

### Scripts

```bash
npm run build      # Compile TypeScript to JavaScript
npm run prebuild   # Clean build directory
npm run postbuild  # Display build completion message
```

### Building

The build process:
1. Removes existing `build/` directory
2. Compiles TypeScript using `tsc`
3. Makes the output executable (`chmod 755`)

### API Integration

This server uses the **National Weather Service API**:
- Base URL: `https://api.weather.gov`
- Supports US locations only
- No API key required
- Returns GeoJSON formatted responses

## 🏗️ Technical Details

### Dependencies

**Runtime:**
- `@modelcontextprotocol/sdk`: MCP protocol implementation
- `zod`: Schema validation and type safety

**Development:**
- `typescript`: TypeScript compiler
- `@types/node`: Node.js type definitions

### Configuration

- **Target**: ES2022 (modern JavaScript features)
- **Modules**: ES modules with Node16 resolution
- **Transport**: stdio (standard input/output)
- **Output**: `build/index.js` (executable)

## 🚨 Error Handling

The server includes robust error handling for:
- Network request failures
- Invalid coordinates (non-US locations)
- Missing or malformed API responses
- Server connection issues

## 📝 License

ISC License - see package.json for details.

## 🔗 Resources

- [Model Context Protocol Documentation](https://modelcontextprotocol.io/)
- [Claude Desktop Integration Issues](https://modelcontextprotocol.io/docs/develop/build-server#claude-for-desktop-integration-issues)
- [National Weather Service API](https://www.weather.gov/documentation/services-web-api)
- [MCP SDK Documentation](https://github.com/modelcontextprotocol/sdk)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with an MCP client
5. Submit a pull request

---

**Repository**: [JamesTL/simpleMCPserver](https://github.com/JamesTL/simpleMCPserver)