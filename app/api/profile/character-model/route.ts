import { NextResponse } from "next/server";
import { readJson, withUser, ok, badRequest } from "@/lib/api";

const bucket = "character-models";

function isMode(value: unknown, allowed: string[], fallback: string) {
  return typeof value === "string" && allowed.includes(value) ? value : fallback;
}

export async function GET() {
  return withUser(async ({ supabase, user }) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("character_model_url, character_model_path, character_model_render_mode, character_model_fit_mode, character_model_anchor_mode")
      .eq("id", user!.id)
      .single();

    if (error) return badRequest(error.message);
    return ok({ model: data });
  });
}

export async function POST(request: Request) {
  return withUser(async ({ supabase, user }) => {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) return badRequest("Missing character model file");

    const renderMode = isMode(formData.get("renderMode"), ["portrait", "scan", "holo"], "portrait");
    const fitMode = isMode(formData.get("fitMode"), ["contain", "cover"], "contain");
    const anchorMode = isMode(formData.get("anchorMode"), ["top", "center", "bottom"], "center");
    const extension = file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() || "webp";
    const path = `${user!.id}/character-model.${extension}`;

    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
      upsert: true,
      contentType: file.type || "image/webp"
    });
    if (uploadError) return badRequest(uploadError.message);

    const { data: publicUrl } = supabase.storage.from(bucket).getPublicUrl(path);
    const payload = {
      character_model_url: publicUrl.publicUrl,
      character_model_path: path,
      character_model_render_mode: renderMode,
      character_model_fit_mode: fitMode,
      character_model_anchor_mode: anchorMode
    };

    const { error: profileError } = await supabase.from("profiles").update(payload).eq("id", user!.id);
    if (profileError) return badRequest(profileError.message);

    return ok({ model: payload });
  });
}

export async function PATCH(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const payload = {
      character_model_render_mode: isMode(body.renderMode, ["portrait", "scan", "holo"], "portrait"),
      character_model_fit_mode: isMode(body.fitMode, ["contain", "cover"], "contain"),
      character_model_anchor_mode: isMode(body.anchorMode, ["top", "center", "bottom"], "center")
    };
    const { error } = await supabase.from("profiles").update(payload).eq("id", user!.id);
    if (error) return badRequest(error.message);
    return ok({ model: payload });
  });
}

export async function DELETE() {
  return withUser(async ({ supabase, user }) => {
    const { data } = await supabase.from("profiles").select("character_model_path").eq("id", user!.id).single();
    if (data?.character_model_path) {
      await supabase.storage.from(bucket).remove([data.character_model_path]);
    }
    await supabase
      .from("profiles")
      .update({
        character_model_url: null,
        character_model_path: null,
        character_model_render_mode: "portrait",
        character_model_fit_mode: "contain",
        character_model_anchor_mode: "center"
      })
      .eq("id", user!.id);

    return NextResponse.json({ cleared: true });
  });
}
