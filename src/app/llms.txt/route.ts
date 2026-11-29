export const dynamic = "force-static";
import { llmsTxt, textResponse } from "@/lib/llms";

export const GET = () => textResponse(llmsTxt());
