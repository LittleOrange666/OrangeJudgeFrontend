<!--
  - OrangeJudge, a competitive programming platform
  -
  - Copyright (C) 2024-2026 LittleOrange666 (orangeminecraft123@gmail.com)
  -
  - This program is free software: you can redistribute it and/or modify
  - it under the terms of the GNU Affero General Public License as published
  - by the Free Software Foundation, either version 3 of the License, or
  - (at your option) any later version.
  -
  - This program is distributed in the hope that it will be useful,
  - but WITHOUT ANY WARRANTY; without even the implied warranty of
  - MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  - GNU Affero General Public License for more details.
  -->

<template>
    <form v-my-submit="on_submit">
        <div class="mb-3">
            <label class="form-label" for="problem_set_name">{{ $t("problemSetForm.name") }}</label>
            <input type="text" class="form-control" id="problem_set_name" maxlength="120" required
                   v-model="form.name">
        </div>
        <div class="mb-3">
            <label class="form-label" for="problem_set_description">{{ $t("problemSetForm.description") }}</label>
            <textarea class="form-control" id="problem_set_description" rows="3" maxlength="5000"
                      v-model="form.description"></textarea>
        </div>
        <div class="mb-3">
            <label class="form-label" for="problem_set_problems">{{ $t("problemSetForm.problems") }}</label>
            <textarea class="form-control font-monospace" id="problem_set_problems" rows="6"
                      v-model="form.problems"></textarea>
        </div>
        <button class="btn btn-primary" type="button" v-my-click="on_submit">{{ submit_text }}</button>
    </form>
</template>

<script setup lang="ts">
import {defineModel, defineProps} from "vue";
import {ProblemSetInput} from "@/utils/datatypes";

const form = defineModel<ProblemSetInput>({required: true});

defineProps<{
    submit_text: string;
    on_submit: () => Promise<void>;
}>();
</script>
