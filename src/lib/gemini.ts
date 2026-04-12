import { VertexAI } from '@google-cloud/vertexai';

const project = process.env.GOOGLE_CLOUD_PROJECT || '';
const location = process.env.GOOGLE_CLOUD_LOCATION || 'asia-south2';

const vertex_ai = new VertexAI({ project: project, location: location });

// Instantiate the model
export const model = vertex_ai.getGenerativeModel({
  model: 'gemini-1.5-flash',
});
