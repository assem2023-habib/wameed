import type { IncomingMessage, ServerResponse } from "node:http";

import { handleContactRequest } from "../server/contact";

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  const { status, body } = await handleContactRequest(request);

  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}
