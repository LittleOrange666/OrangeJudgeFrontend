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
    <div>
        <h3>{{ $t("problemManage.tabs.statement") }}</h3>
        <div class="container-fluid">
            <div class="mb-3">
                <label class="form-label">{{ $t("statement.main") }}</label>
                <VMarkdownEditor v-model="main" :locale="mdLocale"/>
            </div>
            <div class="mb-3">
                <label class="form-label">{{ $t("statement.input") }}</label>
                <VMarkdownEditor v-model="input" :locale="mdLocale"/>
            </div>
            <div class="mb-3">
                <label class="form-label">{{ $t("statement.output") }}</label>
                <VMarkdownEditor v-model="output" :locale="mdLocale"/>
            </div>
            <div class="mb-3">
                <label class="form-label">{{ $t("statement.interaction") }}</label>
                <VMarkdownEditor v-model="interaction" :locale="mdLocale"/>
            </div>
            <div class="mb-3">
                <label class="form-label">{{ $t("statement.scoring") }}</label>
                <VMarkdownEditor v-model="scoring" :locale="mdLocale"/>
            </div>
            <div class="mb-3">
                <label class="form-label">Note</label>
                <VMarkdownEditor v-model="note" :locale="mdLocale"/>
            </div>
            <div class="mb-3">
                <label class="form-label">Custom full Markdown</label>
                <VMarkdownEditor v-model="full" :locale="mdLocale"/>
            </div>
            <div class="card card-body">
                <div class="row" v-for="(sample,i) in samples" :key="i">
                    <div class="col">
                        <label :for="`sample_input_${ i }`" class="form-label">Input {{ i + 1 }}</label>
                        <textarea class="form-control" :id="`sample_input_${ i }`"
                                  rows="3" v-model="sample.in_txt"></textarea>
                    </div>
                    <div class="col">
                        <label :for="`sample_output_${ i }`" class="form-label">Output {{ i + 1 }}</label>
                        <textarea class="form-control" :id="`sample_output_${ i }`"
                                  rows="3" v-model="sample.out_txt"></textarea>
                    </div>
                    <div class="col">
                        <button class="btn btn-danger" v-my-click="async ()=>await removeSample(i)">{{ $t("statement.removeSample") }}</button>
                    </div>
                </div>
                <button class="btn btn-success" v-my-click="addSample">{{ $t("statement.addSample") }}</button>
            </div>
            <button class="btn btn-primary" v-my-click="handleSave">{{ $t("common.save") }}</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import {currentLocale, t} from "@/i18n";
import {computed, defineModel, onMounted, ref} from "vue";
import {ManualSample, ProblemManageDetail} from "@/utils/problemdatas";
import {api, getParam} from "@/utils/tools";
// noinspection TypeScriptCheckImport
import {VMarkdownEditor} from 'vue3-markdown';

// the markdown editor has its own UI strings, in "zh" (Simplified Chinese) or "en"
const mdLocale = computed(() => currentLocale().startsWith("zh") ? "zh" : "en");
import {show_modal} from "@/utils/modal";

const data = defineModel<ProblemManageDetail>({required: true});

const pid = getParam("pid");

const main = ref("");
const input = ref("");
const output = ref("");
const interaction = ref("");
const scoring = ref("");
const note = ref("");
const full = ref("");
const samples = ref<ManualSample[]>([]);

async function save_to_data() {
    data.value.data.statement.main = main.value;
    data.value.data.statement.input = input.value;
    data.value.data.statement.output = output.value;
    data.value.data.statement.interaction = interaction.value;
    data.value.data.statement.scoring = scoring.value;
    data.value.data.statement.note = note.value;
    data.value.data.statement.full = full.value;
    data.value.data.manual_samples = samples.value;
}

async function handleSave() {
    try {
        await api.put("/problem/" + pid + "/manage/statement", {
            statement_main: main.value,
            statement_input: input.value,
            statement_output: output.value,
            statement_interaction: interaction.value,
            statement_scoring: scoring.value,
            statement_note: note.value,
            statement_full: full.value,
            statement_type: "md",
            samples: JSON.stringify(samples.value),
        });
        await show_modal(t("common.success"), t("common.saved"));
        await save_to_data();
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function addSample() {
    samples.value.push({"in_txt": "", "out_txt": ""});
}

async function removeSample(i) {
    samples.value.splice(i, 1);
}

onMounted(() => {
    const statement = data.value.data.statement;
    main.value = statement.main;
    input.value = statement.input;
    output.value = statement.output;
    interaction.value = statement.interaction;
    scoring.value = statement.scoring;
    note.value = statement.note;
    full.value = statement.full;
    samples.value = data.value.data.manual_samples;
});
</script>