<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Dialog from "@/components/Dialog.vue";
import Field from "@/components/Field.vue";
import FormEnd from "@/components/FormEnd.vue";
import SelectField from "@/components/SelectField.vue";
import TextField from "@/components/TextField.vue";
import { useSend } from "@/lib/data";
import type { Member, Project } from "@/lib/types";
import type { ButtonStyle } from "@/lib/ui";

/** A button that opens the form for a new project, or for changing one. */
const { project, members, variant } = defineProps<{
  project?: Project;
  members: Pick<Member, "id" | "name">[];
  variant?: ButtonStyle;
}>();

const router = useRouter();
const { run, busy, failure } = useSend();
const title = project ? "Change project" : "New project";
const open = ref(false);
const form = reactive({ name: "", note: "", status: "active", dueOn: "", leadId: "" });

function show() {
  Object.assign(form, {
    name: project?.name ?? "",
    note: project?.note ?? "",
    status: project?.status ?? "active",
    dueOn: project?.dueOn ?? "",
    leadId: project ? (project.leadId ?? "") : (members[0]?.id ?? ""),
  });
  failure.value = null;
  open.value = true;
}

async function submit() {
  // An empty date or person means "none", which the API expects as null.
  const body = { ...form, dueOn: form.dueOn || null, leadId: form.leadId || null };
  const answer = project
    ? await run<Project>("PUT", `/projects/${project.id}`, body)
    : await run<Project>("POST", "/projects", body);
  if (!answer) return;
  open.value = false;
  if (!project && answer.data) await router.push(`/app/projects/${answer.data.id}`);
}
</script>

<template>
  <Button :variant="variant" @click="show">{{ title }}</Button>
  <Dialog v-model="open" :title="title">
    <form @submit.prevent="submit" class="flex flex-col gap-5">
      <Field
        v-model="form.name"
        name="name"
        label="Name"
        maxlength="120"
        required
        autofocus
        :error="failure?.fields.name"
      />
      <TextField
        v-model="form.note"
        name="note"
        label="Note (optional)"
        maxlength="1000"
        :error="failure?.fields.note"
      />
      <div class="grid gap-5 sm:grid-cols-2">
        <SelectField v-model="form.status" name="status" label="Status">
          <option value="planned">Planned</option>
          <option value="active">Active</option>
          <option value="done">Finished</option>
        </SelectField>
        <Field v-model="form.dueOn" name="dueOn" type="date" label="Due (optional)" :error="failure?.fields.dueOn" />
      </div>
      <SelectField v-model="form.leadId" name="leadId" label="Lead" :error="failure?.fields.leadId">
        <option value="">Nobody yet</option>
        <option v-for="m in members" :key="m.id" :value="m.id">{{ m.name }}</option>
      </SelectField>
      <FormEnd :failure="failure" :busy="busy">{{ project ? "Save changes" : "Add project" }}</FormEnd>
    </form>
  </Dialog>
</template>
