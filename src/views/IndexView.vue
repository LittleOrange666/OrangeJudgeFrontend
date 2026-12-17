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
    <h1>{{ $t("index.welcome") }}</h1>
    <div v-show="!useAuthStore().isLoggedIn">
        <p>{{ $t("index.notLoggedIn") }}</p>
        <i18n-t keypath="index.loginOrSignup" tag="p" scope="global">
            <template #login>
                <router-link to="/login">{{ $t("index.loginLink") }}</router-link>
            </template>
            <template #signup>
                <router-link to="/signup">{{ $t("index.signupLink") }}</router-link>
            </template>
        </i18n-t>
        <br>
        <p>{{ $t("index.then") }}</p>
    </div>
    <i18n-t keypath="index.goProblems" tag="p" scope="global">
        <template #problems>
            <router-link to="/problems">{{ $t("index.problemsLink") }}</router-link>
        </template>
    </i18n-t>
    <i18n-t keypath="index.goContests" tag="p" scope="global">
        <template #contests>
            <router-link to="/contests">{{ $t("index.contestsLink") }}</router-link>
        </template>
    </i18n-t>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {useAuthStore} from '@/stores/auth';
import {useRoute, useRouter} from "vue-router";
import {onMounted} from "vue";
import {show_modal} from "@/utils/modal";
import {getQuery} from "@/utils/tools";

const router = useRouter();
const route = useRoute();

onMounted(async () => {
    if (route.query.msg) {
        const msg = getQuery("msg");
        await router.replace({
            path: route.path,
            query: {}
        })
        await show_modal(t("common.message"), msg, 3000);
    }
})
</script>
