import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ActionTools } from "./action/index.js";
import { UmbracoManagementClient } from "@umb-management-client";

export async function UmbracoWorkflowToolFactory(server: McpServer) {
  const client = UmbracoManagementClient.getClient();

  let manifest;
  try {
    manifest = await client.getManifestManifest();
  } catch (error) {
    // If unable to connect to Umbraco, skip workflow tools
    console.warn("Warning: Could not fetch workflow manifest. Skipping workflow tools.");
    return;
  }

  if (!manifest.some((m) => m.name === "Umbraco Workflow")) {
    return;
  }

  ActionTools.map((tool) => tool()).forEach((tool) =>
    server.tool(tool.name, tool.description, tool.schema, tool.handler)
  );
}