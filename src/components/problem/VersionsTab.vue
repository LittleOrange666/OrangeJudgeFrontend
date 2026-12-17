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
        <h3>{{ $t("problemManage.tabs.versions") }}</h3>
        <div class="row g-3">
            <div class="col-auto">
                <label for="version_name_input" class="visually-hidden">{{ $t("versions.description") }}</label>
                <input type="text" class="form-control" id="version_name_input" :placeholder="$t('versions.description')" v-model="name">
            </div>
            <div class="col-auto">
                <button class="btn btn-primary mb-3" id="create_version" v-my-click="createVersion">
                    {{ $t("versions.publish") }}
                </button>
            </div>
        </div>
        <table class="table table-hover">
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col">{{ $t("versions.description") }}</th>
                <th scope="col">{{ $t("status.time") }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(version, i) in data.versions" :key="i">
                <th scope="row">{{ version.id }}</th>
                <td>{{ version.message }}</td>
                <td class="date-string">{{ useDateFormat(version.date * 1000, 'YYYY/MM/DD HH:mm:ss') }}</td>
            </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {defineProps, ref} from "vue";
import {ProblemManageDetail} from "@/utils/problemdatas";
import {useDateFormat} from "@vueuse/shared";
import {api, getParam} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {useRouter} from "vue-router";

interface Props {
    data: ProblemManageDetail;
}

defineProps<Props>();

const name = ref("");

const router = useRouter();
const pid = getParam("pid");

async function createVersion() {
    try {
        await api.post("/problem/" + pid + "/manage/version", {
            description: name.value
        });
        await show_modal(t("common.success"), t("common.created"));
        router.go(0);
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}
</script>