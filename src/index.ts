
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
      description: "Check whether MAX MCP Gateway is working",
      inputSchema: {}
    },
    async () => ({
      content: [{
        type: "text",
        text: "MAX MCP Gateway is online and ready."
      }]
    })
  );

  server.registerTool(
    "max_idea",
    {
      description: "Create a cinematic factual video idea",
      inputSchema: {
        topic: z.string().describe("Facts topic")
      }
    },
    async ({ topic }) => ({
      content: [{
        type: "text",
        text: `Generate 10 researched factual video ideas about ${topic}. Wait for the user's selection.`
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
};
