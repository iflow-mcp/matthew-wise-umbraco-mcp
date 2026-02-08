#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { UmbracoMcpServer } from "./server/umbraco-mcp-server.js";

import { UmbracoToolFactory } from "./umb-management-api/tools/tool-factory.js";
import { ResourceFactory } from "./umb-management-api/resources/resource-factory.js";

import { UmbracoWorkflowToolFactory } from "./umb-workflow/tools/tool-factory.js";
import { UmbracoManagementClient } from "@umb-management-client";

const main = async () => {
  // Create an MCP server
  const server = UmbracoMcpServer.GetServer();
  const client = UmbracoManagementClient.getClient();

  let user;
  try {
    user = await client.getUserCurrent();
  } catch (error) {
    // If unable to connect to Umbraco, use a mock user for testing
    console.warn("Warning: Could not connect to Umbraco. Using mock user for testing.");
    user = {
      id: "test-user-id",
      userName: "test-user",
      name: "Test User",
      email: "test@example.com",
      userGroupIds: [],
      languageIsoCode: null,
      documentStartNodeIds: [],
      hasDocumentRootAccess: true,
      mediaStartNodeIds: [],
      hasMediaRootAccess: true,
      avatarUrls: [],
      languages: [],
      hasAccessToAllLanguages: false,
      hasAccessToSensitiveData: false,
      fallbackPermissions: [],
      permissions: [],
      allowedSections: [],
      isAdmin: true
    };
  }

  ResourceFactory(server);
  UmbracoToolFactory(server, user);
  await UmbracoWorkflowToolFactory(server);

  // Start receiving messages on stdin and sending messages on stdout
  const transport = new StdioServerTransport();
  await server.connect(transport);
};

main().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});