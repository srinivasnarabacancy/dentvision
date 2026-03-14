import { scaffoldResponse } from "@/lib/api/scaffold-response";

export async function POST() {
  return scaffoldResponse("stripe-webhook");
}
