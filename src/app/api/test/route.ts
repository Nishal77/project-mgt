import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST() {
  try {
    // Test connection
    const { data, error } = await supabase.from("spaces").select("*").limit(1);
    
    if (error && error.code === "42P01") {
      // Tables don't exist yet - we need to create them
      return NextResponse.json({ 
        status: "tables_missing", 
        message: "Tables need to be created. Please run the SQL setup in Supabase dashboard.",
        error: error.message 
      });
    }
    
    return NextResponse.json({ status: "ok", data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
