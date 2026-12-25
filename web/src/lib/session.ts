import { shallowRef } from "vue";
import { ApiError, getJson } from "@/lib/api";
import type { User } from "@/lib/types";

/** The signed-in user, or null. Pages inside the app always have one. */
export const user = shallowRef<User | null>(null);

export async function loadUser() {
  try {
    user.value = await getJson<User>("/auth/me");
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 401)) throw error;
    user.value = null;
  }
}
