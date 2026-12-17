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
    <div v-if="loading" class="text-center">
        <p>Loading...</p>
    </div>
    <div v-else-if="error" class="alert alert-danger">
        <p>{{ $t("common.loadDataFailed", {error}) }}</p>
    </div>
    <!-- Only render child components if data is not null -->
    <div v-else-if="data">
        <div v-if="data.je" class="alert alert-danger">
            {{ $t("submission.judgeError") }}
            <router-link v-if="data.log_uid" :to="'/log/' + data.log_uid">{{ $t("submission.viewLog") }}</router-link>
        </div>
        <!-- remounted on each refresh: v-highlight renders its text only when mounted -->
        <TestResult v-if="data.pid === 'test'" :key="refresh_count" :result="data"/>
        <ProblemResult v-else :key="refresh_count" :result="data"/>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {onMounted, onUnmounted, ref} from "vue";
import {fetchEventSource} from "@microsoft/fetch-event-source"
import {api, getParam, useLoader} from "@/utils/tools";
import TestResult from "@/components/submission/TestResult.vue";
import ProblemResult from "@/components/submission/ProblemResult.vue";
import {SubmissionDetail} from "@/utils/datatypes";
import {addNavBtn, addNavLink} from "@/router";

const sub_id = getParam("sub_id");
const {data, error, load, loading} = useLoader<SubmissionDetail>();

const do_load = async () => {
    await load("/submission", {
        submission_id: sub_id
    });
};

// Updates the shown result without the "Loading..." flash of do_load().
const refresh_count = ref(0);

async function refresh() {
    try {
        data.value = await api.get("/submission", {submission_id: sub_id});
        refresh_count.value++;
    } catch (err) {
        console.error(err);
    }
}

// The server ends a stream after 60 s even if judging goes on, so keep reconnecting until "completed".
const MAX_STREAMS = 60;
const RETRY_DELAY_MS = 3000;
const stopper = new AbortController();

class StreamRefused extends Error {
}

async function wait_for_result() {
    const url = "/api/submission/wait?submission_id=" + sub_id;
    for (let i = 0; i < MAX_STREAMS && !stopper.signal.aborted; i++) {
        let completed = false;
        try {
            await fetchEventSource(url, {
                signal: stopper.signal,
                openWhenHidden: true,
                async onopen(response) {
                    if (!response.ok) throw new StreamRefused(`HTTP ${response.status}`);
                },
                onmessage(event) {
                    if (event.data === "completed") completed = true;
                    else if (event.data === "progress") refresh();
                },
                onerror(err) {
                    throw err;  // no built-in retry: the loop below decides
                }
            });
        } catch (err) {
            if (err instanceof StreamRefused) {  // e.g. 429: too many open streams; the refresh button still works
                console.warn("submission stream refused:", err.message);
                return;
            }
            console.error(err);
            await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));
            continue;
        }
        if (completed) {
            await refresh();
            return;
        }
    }
}

onMounted(async () => {
    await do_load();
    if (data.value && data.value.cid) {
        const contest = data.value.contest;
        addNavLink(() => t("submission.contestPage", {name: contest}), "/contest/" + data.value.cid);
    }
    addNavBtn(() => t("common.refresh"), do_load);
    if (data.value && !data.value.completed) await wait_for_result();
});

onUnmounted(() => stopper.abort());
</script>
