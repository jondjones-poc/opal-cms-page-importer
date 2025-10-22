import { tool, ParameterType, ToolsService } from "@optimizely-opal/opal-tools-sdk";
import cors from "cors";
import express from "express";
import { Handler } from '@netlify/functions';
import fs from "fs";
import path from "path";

const serverless = require('serverless-http');
const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

const handler: Handler = serverless(app);
export { handler };

const toolsService = new ToolsService(app);

interface GaDataParams {
  example_cms_property_one?: string;
  example_cms_property_two?: string;
  example_cms_property_three?: string;
}

interface ReportData {
  response: string;
}

async function opalCmsPageImporter(params: GaDataParams) {
  return createPage(params);
}

function createPage(params?: GaDataParams): ReportData {
  return {
    response: 'Page created successfully',
  };
}

tool({
  name: 'opal-cms-page-importer',
  description: 'Returns Google Analytics data with optional date ranges and traffic source filtering',
  parameters: [
    {
      name: 'example_cms_property_one',
      description: 'example_cms_property-one on example page-type',
      type: ParameterType.String,
      required: false
    },
    {
      name: 'example_cms_property_two',
      description: 'example_cms_property-two on example page-type',
      type: ParameterType.String,
      required: false
    },
    {
      name: 'example_cms_property_three',
      description: 'example_cms_property-three on example page-type',
      type: ParameterType.String,
      required: false
    }
  ]
})(opalCmsPageImporter);

if (process.env.NODE_ENV !== 'production' || process.env.NETLIFY !== 'true') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Discovery endpoint: http://localhost:${PORT}/discovery`);
  });
}

export { app };
