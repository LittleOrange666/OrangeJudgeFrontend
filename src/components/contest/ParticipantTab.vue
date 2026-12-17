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
        <div v-if="can_edit">
            <form v-my-submit="handleAdd">
                <div class="row">
                    <div class="col-auto">
                        <input type="text" class="form-control" v-model="username" :placeholder="$t('participants.userId')" required>
                    </div>
                    <div class="col-auto">
                        <button class="btn btn-primary">{{ $t("participants.add") }}</button>
                    </div>
                </div>
            </form>
            <form v-my-submit="handleAdds">
                <div class="row">
                    <div class="col-auto">
                        <input type="file" class="form-control" accept=".csv, .xlsx" name="file" id="uploadFile">
                    </div>
                    <div class="col-auto">
                        <button class="btn btn-primary">{{ $t("participants.addBatch") }}</button>
                    </div>
                </div>
            </form>
        </div>
        <div v-if="participantsLoading" class="text-center">
            <p>Loading...</p>
        </div>
        <div v-else-if="participantsError" class="alert alert-danger">
            <p>{{ $t("common.loadPageFailed", {error: participantsError}) }}</p>
        </div>
        <table class="table table-hover table-striped" v-else>
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col">ID</th>
                <th scope="col" v-if="can_edit"></th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(user,index) in participantsData.participants" :key="index">
                <th scope="row">{{ index }}</th>
                <td><a href="/user/{{ user }}" target="_blank">{{ user }}</a></td>
                <td v-if="can_edit">
                    <button class="btn btn-danger" v-my-click="async()=>await handleDelete(user)">{{ $t("participants.remove") }}</button>
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</template>
<script setup lang="ts">
import {t} from "@/i18n";
import {computed, defineProps, onMounted, ref} from 'vue';
import {ContestDetail} from "@/utils/datatypes";
import {api, getParam, useLoader} from "@/utils/tools";
import {show_modal} from "@/utils/modal";

interface Props {
    data: ContestDetail
}

interface Participants {
    participants: string[];
}

const props = defineProps<Props>();
const can_edit = computed(() => props.data.can_edit);
const cid = getParam("cid");

const username = ref("");

const participants = useLoader<Participants>();

const participantsLoading = computed(() => participants.loading.value);
const participantsError = computed(() => participants.error.value);
const participantsData = computed(() => participants.data.value);

async function handleAdd() {
    try {
        await api.post("/contest/" + cid + "/manage/participant", {
            username: username.value
        });
        await show_modal(t("common.success"), t("participants.added"));
        await participants.load("/contest/" + cid + "/participants");
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function handleAdds() {
    const uploadFile = document.getElementById("uploadFile") as HTMLInputElement;
    try {
        await api.post("/contest/" + cid + "/manage/participant", {
            file: uploadFile.files[0],
        });
        await show_modal(t("common.success"), t("participants.added"));
        await participants.load("/contest/" + cid + "/participants");
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function handleDelete(name: string) {
    try {
        await api.delete("/contest/" + cid + "/manage/participant", {
            username: name
        });
        await show_modal(t("common.success"), t("participants.removed"));
        await participants.load("/contest/" + cid + "/participants");
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

onMounted(async () => {
    await participants.load("/contest/" + cid + "/participants");
})
</script>