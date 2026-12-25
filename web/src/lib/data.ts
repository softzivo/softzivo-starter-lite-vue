import { ref, shallowRef, watch } from "vue";
import { useRouter } from "vue-router";
import { ApiError, getJson, send, type Failure, type Method } from "@/lib/api";
import { loadUser, user } from "@/lib/session";

/** Goes up after every change, so that the page reads its data again. */
const version = ref(0);

/** Why the page can't be shown. `AppLayout` then says so in its place. */
export const problem = ref<"missing" | "down" | null>(null);

/**
 * Reads from the API. The value is null until the answer is there. It is read
 * again when the path changes and after every change made with `useSend`.
 */
export function useData<T>(path: () => string) {
  const router = useRouter();
  const data = shallowRef<T | null>(null);

  watch(
    [path, version],
    async ([now], _before, onCleanup) => {
      let late = false;
      onCleanup(() => (late = true));
      try {
        const answer = await getJson<T>(now);
        if (!late) data.value = answer;
      } catch (error) {
        if (late) return;
        const status = error instanceof ApiError ? error.status : 0;
        if (status === 401) {
          user.value = null;
          await router.replace("/login");
        } else {
          problem.value = status === 404 ? "missing" : "down";
        }
      }
    },
    { immediate: true },
  );

  return data;
}

/**
 * For every form and button that changes something. `run` sends the change and
 * reloads the page's data. It returns the API's answer, or null after a failure.
 * Set `reload` to false when the user goes to another page afterwards.
 */
export function useSend({ reload = true } = {}) {
  const busy = ref(false);
  const failure = shallowRef<Failure | null>(null);

  async function run<T = unknown>(method: Method, path: string, body?: unknown): Promise<{ data: T | null } | null> {
    busy.value = true;
    const result = await send<T>(method, path, body);
    failure.value = result.failure;
    if (!result.failure) {
      // The change is saved. If this fails, the next page load says why.
      await loadUser().catch(() => {});
      if (reload) version.value++;
    }
    busy.value = false;
    return result.failure ? null : { data: result.data };
  }

  return { run, busy, failure };
}

/** For the forms that log you in. Opens the app when it worked. */
export function useAuth(path: string) {
  const router = useRouter();
  const { run, busy, failure } = useSend({ reload: false });

  async function submit(body: Record<string, string>) {
    if (await run("POST", path, body)) await router.replace("/app");
  }

  return { submit, busy, failure };
}
