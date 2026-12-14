import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

// One-off: name CAA driver 10176 as Brandon Jones and link his Samsara driver.
// Only fills a driver that has no name yet, so it can never overwrite anything. Removed after use.
export async function GET() {
  try {
    const rows = await query(
      `UPDATE driver_master
          SET driver_name = 'Brandon Jones', samsara_driver_id = '51171777', updated_at = now()
        WHERE driver_id = '10176' AND driver_name IS NULL
        RETURNING driver_id, driver_name, samsara_driver_id`
    );
    return NextResponse.json({ updated: rows.length, rows });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
