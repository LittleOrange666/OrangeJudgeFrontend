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
    <h1>{{ $t("route.contests") }}</h1>
    <form v-if="hasProblemPermission" v-my-submit="handleCreate">
        <div class="row">
            <div class="col-auto">
                <input type="text" class="form-control" v-model="contest_name" :placeholder="$t('contests.name')"
                       pattern="^.{1,120}$"
                       required>
            </div>
            <div class="col-auto">
                <button class="btn btn-primary" :disabled="contest_name==''">{{ $t("contests.create") }}</button>
            </div>
        </div>
    </form>
    <table class="table table-hover table-striped" v-if="ok">
        <thead>
        <tr>
            <th scope="col">{{ $t("contests.name") }}</th>
            <th scope="col">{{ $t("contests.startTime") }}</th>
            <th scope="col">{{ $t("contests.duration") }}</th>
            <th scope="col">{{ $t("contests.actions") }}</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="content in contents" :key="content.cid">
            <th scope="row">
                <router-link :to="`/contest/${content.cid}`">{{ content.name }}</router-link>
            </th>
            <td class="date-string">{{ timestamp_to_str(content.start_time) }}</td>
            <td class="time-string">{{ minute_to_str(content.elapsed) }}</td>
            <td>
                <div class="row">
                    <div class="row">
                        <div class="col-auto" v-if="content['can_register']">
                            <button class="btn btn-danger" v-if="content.is_registered"
                                    v-my-click="async()=>await handleUnregister(content.cid)">{{ $t("contests.unregister") }}
                            </button>
                            <button class="btn btn-primary" v-else
                                    v-my-click="async()=>await handleRegister(content.cid)">{{ $t("contests.register") }}
                            </button>
                        </div>
                        <div class="col-auto" v-if="content.can_virtual">
                            <router-link class="btn btn-secondary" :to="`/virtual_register/${content.cid}`">{{ $t("route.virtualRegister") }}
                            </router-link>
                        </div>
                    </div>
                </div>
            </td>
        </tr>
        </tbody>
    </table>
    <PageBar :page_manager="page_manager"/>
</template>
<script setup lang="ts">
import {t} from "@/i18n";
import {usePage} from "@/utils/page";
import PageBar from "@/components/PageBar.vue";
import {onMounted, ref} from "vue";
import {hasProblemPermission} from "@/utils/accounts";
import {api, minute_to_str, timestamp_to_str} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import router from "@/router";
import {ContestSummary} from "@/utils/datatypes";

const page_manager = usePage<ContestSummary>("/contest");
const ok = page_manager.ok;
const contents = page_manager.contents;
const contest_name = ref("");

const handleCreate = async () => {
    try {
        const data = await api.post("/contest", {
            contest_name: contest_name.value,
        });
        const idx = data["contest_id"];
        await router.push(`/contest/${idx}`);
    } catch (err) {
        await show_modal(t("contests.createFailed"), err.message);
    }
};

const handleRegister = async (cid) => {
    try {
        await api.post("/contest/" + cid + "/register");
        await show_modal(t("common.success"), t("contests.registered"));
        await page_manager.refresh();
    } catch (err) {
        await show_modal(t("contests.registerFailed"), err.message);
    }
};

const handleUnregister = async (cid) => {
    try {
        await api.post("/contest/" + cid + "/unregister");
        await show_modal(t("common.success"), t("contests.unregistered"));
        await page_manager.refresh();
    } catch (err) {
        await show_modal(t("contests.unregisterFailed"), err.message);
    }
};

onMounted(async () => {
    await page_manager.refresh();
});
</script>