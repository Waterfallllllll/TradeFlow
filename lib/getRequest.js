import request from "@/data/request.json";

export async function getRequest(id) {
  if (id && id !== request.id) {
    return null;
  }

  return structuredClone(request);
}
