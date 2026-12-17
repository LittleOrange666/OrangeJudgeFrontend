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
        <p>{{ $t("user.loadFailed", {error}) }}</p>
    </div>
    <div v-else-if="data">
        <h1>{{ data.display_name }}</h1>
        <p class="text-muted">{{ data.username }}</p>
        <router-link class="btn btn-secondary" :to="`/status?user=${encodeURIComponent(data.username)}`">
            {{ $t("user.submissions") }}
        </router-link>
    </div>
</template>

<script setup lang="ts">
import {getParam, useLoader} from "@/utils/tools";
import {PublicUserInfo} from "@/utils/datatypes";
import {onMounted} from "vue";

const username = getParam("username");

const {data, error, loading, load} = useLoader<PublicUserInfo>();
onMounted(async () => {
    await load("/accounts/user/" + encodeURIComponent(username));
});
</script>
