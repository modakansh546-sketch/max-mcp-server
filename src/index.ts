
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "MAX MCP Gateway",
    version: "1.0.0"
  });

  server.registerTool(
    "max_status",
    {
      description: "Check MAX gateway status",
      inputSchema: z.object({})
    },
    async () => ({
      content: [{ type: "text", text: "MAX MCP Gateway is online!" }]
    })
  );

  server.registerTool(
    "max_idea",
    {
      description: "Prepare 10 factual video ideas",
      inputSchema: z.object({ topic: z.string() })
    },
    async ({ topic }) => ({
      content: [{
        type: "text",
        text: `Prepare 10 researched factual video ideas about ${topic}. Research is not connected yet.`
      }]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  }
} satisfies ExportedHandler;
