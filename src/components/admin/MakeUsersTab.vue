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
        <i18n-t keypath="makeUsers.intro" tag="p" class="text-muted" scope="global">
            <template #username><code>username</code></template>
            <template #password><code>password</code></template>
            <template #email><code>email</code></template>
            <template #displayName><code>display_name</code></template>
        </i18n-t>
        <form v-my-submit="handleParse">
            <div class="row mb-3">
                <div class="col-auto">
                    <input type="file" class="form-control" accept=".csv, .xlsx" ref="fileInput" required>
                </div>
                <div class="col-auto">
                    <button class="btn btn-primary">{{ $t("makeUsers.parse") }}</button>
                </div>
            </div>
        </form>
        <div v-if="parsed">
            <div class="alert alert-warning" v-if="parsed.existed.length > 0">
                {{ $t("makeUsers.existed") }}
                {{ parsed.existed.map(o => o[0]).join(", ") }}
            </div>
            <div v-if="parsed.users.length > 0">
                <h5>{{ $t("makeUsers.willCreate", {n: parsed.users.length}) }}</h5>
                <table class="table table-hover table-striped">
                    <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">username</th>
                        <th scope="col">password</th>
                        <th scope="col">email</th>
                        <th scope="col">display_name</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="(user, i) in parsed.users" :key="i">
                        <th scope="row">{{ i + 1 }}</th>
                        <td>{{ user[0] }}</td>
                        <td>{{ user[1] }}</td>
                        <td>{{ user[2] || $t("makeUsers.generated") }}</td>
                        <td>{{ user[3] }}</td>
                    </tr>
                    </tbody>
                </table>
                <button class="btn btn-success" v-my-click="handleCreate">{{ $t("makeUsers.create") }}</button>
            </div>
            <div v-else class="alert alert-info">{{ $t("makeUsers.nothing") }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {ref} from "vue";
import {api} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {ParsedUsers} from "@/utils/datatypes";

const fileInput = ref<HTMLInputElement | null>(null);
const parsed = ref<ParsedUsers | null>(null);

async function handleParse() {
    const file = fileInput.value?.files?.[0];
    if (!file) {
        await show_modal(t("common.failure"), t("makeUsers.chooseFile"));
        return;
    }
    try {
        parsed.value = await api.post("/admin/users/parse", {file: file});
    } catch (err) {
        parsed.value = null;
        await show_modal(t("common.failure"), (err as Error).message);
    }
}

async function handleCreate() {
    if (!parsed.value || parsed.value.users.length === 0) return;
    try {
        const data = await api.post("/admin/users", {users: JSON.stringify(parsed.value.users)});
        parsed.value = null;
        if (fileInput.value) fileInput.value.value = "";
        await show_modal(t("common.success"), t("makeUsers.created", {n: data.created}));
    } catch (err) {
        await show_modal(t("common.failure"), (err as Error).message);
    }
}
</script>
