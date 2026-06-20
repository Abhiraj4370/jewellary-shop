import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const categorySlug = req.nextUrl.searchParams.get("category");

  let result;
  if (categorySlug) {
    const cat = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, categorySlug))
      .limit(1);

    if (cat.length === 0) {
      return NextResponse.json([]);
    }

    result = await db
      .select()
      .from(products)
      .where(eq(products.categoryId, cat[0].id));
  } else {
    result = await db.select().from(products);
  }

  return NextResponse.json(result);
}
