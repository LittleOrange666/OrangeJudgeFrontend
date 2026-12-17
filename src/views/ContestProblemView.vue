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
    <div v-if="data">
        <h1 class="text-center">{{ data.name }}</h1>
        <p class="text-center">Time Limit:{{ data.time_limit }}ms</p>
        <p class="text-center">Memory Limit:{{ data.memory_limit }}MB</p>
        <p class="text-center" v-if="data.problem_type === 'communication'">
            {{ $t("problem.interactive") }}<span v-if="data.interact_num > 1">{{ $t("problem.interactNum", {n: data.interact_num}) }}</span>
        </p>
        <p class="text-center" v-if="data.problem_type === 'output_only'">Output Only</p>
        <div v-html="statementHtml" id="main_content" class="statement" v-math></div>
        <div class="container test-case" v-for="(sample,i) in data.samples" :key="i">
            <div class="row">
                <div class="col"><h3>{{ $t("problem.sampleInput", {n: i + 1}) }}</h3></div>
                <div class="col"><h3>{{ $t("problem.sampleOutput", {n: i + 1}) }}</h3></div>
            </div>
            <div class="row">
                <div class="col">
                    <pre class="can-copy">{{ sample.input }}</pre>
                </div>
                <div class="col">
                    <pre class="can-copy">{{ sample.output }}</pre>
                </div>
            </div>
        </div>
        <template v-if="isLoggedIn">
            <OutputSubmit :pid="data.internal_pid" :cid="cid" :testcase-count="data.testcase_count"
                          v-if="data.problem_type === 'output_only'"/>
            <CodeSubmit :pid="data.internal_pid" :cid="cid" :allowed_lang="data.allowed_languages" v-else/>
        </template>
        <div v-else class="alert alert-info">
            <p>{{ $t("problem.loginToSubmit") }}</p>
        </div>
    </div>
    <div v-else-if="error" class="alert alert-danger">
        <p>{{ $t("problem.loadFailed", {error}) }}</p>
    </div>
    <div v-else class="text-center">
        <p>Loading...</p>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {computed, onMounted} from "vue";
import {getParam, useLoader} from "@/utils/tools";
import CodeSubmit from "@/components/CodeSubmit.vue";
import OutputSubmit from "@/components/OutputSubmit.vue";
import {isLoggedIn} from "@/utils/accounts";
import {setTitle} from "@/router";
import {sanitizeStatement} from "@/utils/sanitize";
import {ContestProblemDetail} from "@/utils/datatypes";

const pid: string = getParam("pid");
const cid: string = getParam("cid");

const {data, error, load} = useLoader<ContestProblemDetail>();
const statementHtml = computed(() => sanitizeStatement(data.value?.statement_html, cid));

onMounted(async () => {
    await load("/contest/" + cid + "/problem/" + pid);
    const name = data.value.name;
    setTitle(() => t("route.contest") + " - " + cid + " - " + t("route.problem") + " - " + name);
});
</script>