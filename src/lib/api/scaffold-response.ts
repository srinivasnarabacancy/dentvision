import { NextResponse } from "next/server";

export function scaffoldResponse(area: string) {
  return NextResponse.json({
    area,
    status: "scaffolded",
    message: `The ${area} API surface is reserved and ready for Supabase-backed implementation.`,
    nextSteps: ["Add Zod validation", "Wire service layer", "Apply role-based authorization"]
  });
}
