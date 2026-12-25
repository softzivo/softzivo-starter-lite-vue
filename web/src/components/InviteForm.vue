<script setup lang="ts">
import { Check, Copy } from "@lucide/vue";
import { reactive, ref } from "vue";
import Button from "@/components/Button.vue";
import Field from "@/components/Field.vue";
import SelectField from "@/components/SelectField.vue";
import { useSend } from "@/lib/data";

const { run, busy, failure } = useSend();
const form = reactive({ email: "", role: "member" });
const invite = ref<{ email: string; link: string } | null>(null);
const copied = ref(false);

async function submit() {
  const { email } = form;
  const answer = await run<{ link: string }>("POST", "/team/invites", form);
  copied.value = false;
  invite.value = answer?.data ? { email, link: answer.data.link } : null;
  if (answer) Object.assign(form, { email: "", role: "member" });
}

async function copy(link: string) {
  copied.value = await navigator.clipboard.writeText(link).then(
    () => true,
    () => false,
  );
}

function selectAll(event: FocusEvent) {
  (event.target as HTMLInputElement).select();
}
</script>

<template>
  <form @submit.prevent="submit" class="flex flex-col gap-4">
    <Field
      v-model="form.email"
      name="email"
      type="email"
      label="Email"
      maxlength="254"
      required
      autocomplete="off"
      :error="failure?.fields.email"
    />
    <SelectField v-model="form.role" name="role" label="Role" hint="Owners manage the team and delete projects">
      <option value="member">Member</option>
      <option value="owner">Owner</option>
    </SelectField>
    <Button type="submit" :disabled="busy">Invite</Button>
    <p role="alert" class="text-bad">{{ failure?.message }}</p>
    <div v-if="invite" role="status" class="rounded-2xl bg-good-soft p-4">
      <p class="wrap-break-word">
        <span class="font-semibold">{{ invite.email }} is invited.</span>
        You can also send this link yourself. It is shown only now.
      </p>
      <div class="mt-3 flex gap-2">
        <input
          readonly
          aria-label="Invite link"
          :value="invite.link"
          @focus="selectAll"
          class="min-h-11 min-w-0 flex-1 rounded-lg border border-muted bg-canvas px-3"
        />
        <Button variant="outline" @click="copy(invite.link)">
          <component :is="copied ? Check : Copy" aria-hidden="true" class="h-4 w-4" />
          {{ copied ? "Copied" : "Copy" }}
        </Button>
      </div>
    </div>
  </form>
</template>
