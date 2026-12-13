import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { McpAgent } from "agents/mcp";
import { z } from "zod";

export class MAXMCP extends McpAgent {
  server = new McpServer({
      name: "MAX MCP Gateway",
          version: "1.0.0"
            });

              async init() {
                  this.server.registerTool(
                        "max_status",
                              {
                                      description: "Check MAX gateway status",
                                              inputSchema: {}
                                                    },
                                                          async () => ({
                                                                  content: [
                                                                            {
                                                                                        type: "text",
                                                                                                    text: "MAX MCP Gateway is online!"
                                                                                                              }
                                                                                                                      ]
                                                                                                                            })
                                                                                                                                );

                                                                                                                                    this.server.registerTool(
                                                                                                                                          "max_idea",
                                                                                                                                                {
                                                                                                                                                        description: "Generate factual video ideas",
                                                                                                                                                                inputSchema: {
                                                                                                                                                                          topic: z.string()
                                                                                                                                                                                  }
                                                                                                                                                                                        },
                                                                                                                                                                                              async ({ topic }) => ({
                                                                                                                                                                                                      content: [
                                                                                                                                                                                                                {
                                                                                                                                                                                                                            type: "text",
                                                                                                                                                                                                                                        text: `Generate 10 researched factual video ideas about ${topic}. Wait for user selection.`
                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                          ]
                                                                                                                                                                                                                                                                })
                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                      export default MAXMCP.serve("/mcp");