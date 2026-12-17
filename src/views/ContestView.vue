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
        <p>{{ $t("common.loadPageFailed", {error}) }}</p>
    </div>
    <div v-else>
        <div class="row">
            <div class="col-auto">
                <p class="h2" v-text="status_text"></p>
            </div>
            <div class="col-auto" v-if="show_timer">
                <p class="h2 text-secondary">{{ timer_text }}</p>
            </div>
            <div class="col-auto" v-if="can_register">
                <button class="btn btn-danger" v-if="is_registered" v-my-click="handleUnregister">{{ $t("contests.unregister") }}</button>
                <button class="btn btn-primary" v-else v-my-click="handleRegister">{{ $t("contests.register") }}</button>
            </div>
        </div>
        <ul class="nav nav-tabs">
            <li class="nav-item" role="presentation">
                <a class="nav-link active" id="index_page_tab" data-bs-toggle="tab" data-bs-target="#index_page"
                   type="button" role="tab" aria-controls="index_page" aria-selected="true">{{ $t("contest.index") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="status_tab" data-bs-toggle="tab" data-bs-target="#status" type="button"
                   role="tab"
                   aria-controls="status" aria-selected="false">{{ $t("route.status") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="standing_tab" data-bs-toggle="tab" data-bs-target="#standing" type="button"
                   role="tab"
                   aria-controls="standing" aria-selected="false">{{ $t("contest.standing") }}</a>
            </li>
            <li class="nav-item" role="presentation" v-if="can_edit">
                <a class="nav-link" id="edit_tab" data-bs-toggle="tab" data-bs-target="#edit" type="button" role="tab"
                   aria-controls="edit" aria-selected="false">{{ $t("contest.manage") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="participants_tab" data-bs-toggle="tab" data-bs-target="#participants"
                   type="button"
                   role="tab"
                   aria-controls="participants" aria-selected="false">{{ $t("contest.participants") }}</a>
            </li>
        </ul>
        <div class="tab-content">
            <div id="index_page" class="tab-pane fade show active">
                <IndexTab :do_load="do_load" :data="data" v-if="loaded('#index_page')"/>
            </div>
            <div id="status" class="tab-pane fade">
                <StatusTab :data="data" v-if="loaded('#status')"/>
            </div>
            <div id="standing" class="tab-pane fade">
                <StandingTab :data="data" v-if="loaded('#standing')"/>
            </div>
            <div id="edit" class="tab-pane fade" v-if="can_edit">
                <EditTab :data="data" :do_load="do_load" v-if="loaded('#edit')"/>
            </div>
            <div id="participants" class="tab-pane fade">
                <ParticipantTab :data="data" v-if="loaded('#participants')"/>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {api, getParam, useLoader} from "@/utils/tools";
import {computed, onMounted, ref, watchEffect} from "vue";
import IndexTab from "@/components/contest/IndexTab.vue";
import StatusTab from "@/components/contest/StatusTab.vue";
import StandingTab from "@/components/contest/StandingTab.vue";
import EditTab from "@/components/contest/EditTab.vue";
import ParticipantTab from "@/components/contest/ParticipantTab.vue";
import useTab from "@/utils/tab";
import {show_modal} from "@/utils/modal";
import {addNavBtn, clearNav, setTitle} from "@/router";
import {contest_status_text} from "@/utils/constants";
import {ContestDetail} from "@/utils/datatypes";
import useTimer from "@/utils/timer";

const {data, error, loading, load} = useLoader<ContestDetail>();
const {init, loaded, updateTab} = useTab();

const cid = getParam("cid");

const can_register = computed(() => data.value && data.value["can_register"]);
const is_registered = computed(() => data.value && data.value["is_registered"]);
const can_edit = computed(() => data.value && data.value["can_edit"]);
const status_text = computed(() => data.value && data.value["status"] ?
    contest_status_text(data.value["status"]) : "???");

const show_timer = ref(false);
const timer = useTimer(+new Date() + 1000000000);

const timer_text = computed(() => timer.text.value);

async function do_load() {
    await load("/contest/" + cid);
    clearNav();
    const name = data.value["name"];
    setTitle(() => t("route.contest") + " - " + name);
    addNavBtn(() => t("common.refresh"), do_load);
    if (data.value.target) {
        timer.updateTarget(data.value.target * 1000);
        show_timer.value = true;
    } else {
        timer.updateTarget(+new Date() + 1000000000);
        show_timer.value = false;
    }
    await updateTab();
}

async function handleRegister() {
    try {
        await api.post("/contest/" + cid + "/register");
        await show_modal(t("common.success"), t("contests.registered"));
        await do_load();
    } catch (err) {
        await show_modal(t("contests.registerFailed"), err.message);
    }
}

async function handleUnregister() {
    try {
        await api.post("/contest/" + cid + "/unregister");
        await show_modal(t("common.success"), t("contests.unregistered"));
        await do_load();
    } catch (err) {
        await show_modal(t("contests.unregisterFailed"), err.message);
    }
}

onMounted(async () => {
    watchEffect(async () => {
        if (timer.isExpired.value) {
            await do_load();
        }
    });
    await do_load();
    await init();
    setTitle(() => t("route.contest") + " - " + cid);
});
</script>