export const dynamic = "force-static";
import { llmsFullTxt, textResponse } from "@/lib/llms";

export const GET = () => textResponse(llmsFullTxt());
