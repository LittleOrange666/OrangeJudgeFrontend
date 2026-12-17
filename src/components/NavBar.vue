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
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
            <router-link class="navbar-brand" to="/">
                <img v-if="logoUrl" :src="logoUrl" :alt="servername" class="ba-brand-logo">
                <template v-else>{{ servername }}</template>
            </router-link>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent" style="justify-content: space-between;">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0 d-flex" id="navbarFirstBlock">
                    <li class="nav-item">
                        <router-link to="/" class="nav-link active">{{ $t("nav.home") }}</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/problems" class="nav-link active">{{ $t("nav.problems") }}</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/problem_sets" class="nav-link active">{{ $t("nav.problemSets") }}</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/contests" class="nav-link active">{{ $t("nav.contests") }}</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/test" class="nav-link active">{{ $t("nav.test") }}</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/status" class="nav-link active">{{ $t("nav.status") }}</router-link>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button"
                           data-bs-toggle="dropdown"
                           aria-expanded="false">
                            {{ $t("nav.about") }}
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li>
                                <router-link to="/about" class="dropdown-item">{{ $t("nav.aboutJudge") }}</router-link>
                            </li>
                            <li><a class="dropdown-item" href="https://github.com/LittleOrange666/OrangeJudge/wiki">{{ $t("nav.tutorial") }}</a>
                            </li>
                            <li><a class="dropdown-item" href="/api/api-docs">API</a></li>
                        </ul>
                    </li>
                </ul>
                <ul class="navbar-nav navbar-text">
                    <li class="nav-item" v-if="!isLoggedIn">
                        <router-link to="/preferences" class="nav-link active">{{ $t("nav.preferences") }}</router-link>
                    </li>
                    <li class="nav-item" v-if="!isLoggedIn">
                        <router-link to="/login" class="nav-link active">{{ $t("nav.login") }}</router-link>
                    </li>
                    <li class="nav-item dropdown" v-if="isLoggedIn">
                        <a class="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button"
                           aria-expanded="false">{{ authStore.display_name }}</a>
                        <ul class="dropdown-menu">
                            <li>
                                <router-link class="dropdown-item" :to="`/user/${authStore.username}`">{{ $t("nav.profile") }}
                                </router-link>
                            </li>
                            <li>
                                <router-link class="dropdown-item" :to="`/status?user=${authStore.username}`">{{ $t("nav.mySubmissions") }}
                                </router-link>
                            </li>
                            <li>
                                <router-link class="dropdown-item" to="/settings">{{ $t("nav.accountSettings") }}</router-link>
                            </li>
                            <li>
                                <router-link class="dropdown-item" to="/preferences">{{ $t("nav.preferences") }}</router-link>
                            </li>
                            <li v-if="hasProblemPermission">
                                <hr class="dropdown-divider">
                            </li>
                            <li v-if="hasProblemPermission">
                                <router-link class="dropdown-item" to="/admin/problem">{{ $t("nav.problemsManage") }}</router-link>
                            </li>
                            <li v-if="hasRootPermission">
                                <hr class="dropdown-divider">
                            </li>
                            <li v-if="hasRootPermission">
                                <router-link class="dropdown-item" to="/admin">{{ $t("nav.admin") }}</router-link>
                            </li>
                        </ul>
                    </li>
                    <li class="nav-item" v-if="isLoggedIn">
                        <a @click.prevent="authStore.logout()" href="#" class="nav-link active">{{ $t("nav.logout") }}</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<script setup lang="ts">
import {useAuthStore} from '@/stores/auth';
import {hasProblemPermission, hasRootPermission, isLoggedIn} from "@/utils/accounts";
import {computed, ref, watch} from "vue";
import {useServerInfoStore} from "@/stores/serverInfo";
import {usePreferencesStore} from "@/stores/preferences";
import {logoFor} from "@/utils/baLogo";

const authStore = useAuthStore();
const serverInfoStore = useServerInfoStore();
const servername = computed(() => serverInfoStore.server_info.site_name || "OrangeJudge");

// the BA style shows the site name as its title logo, the one place the logo appears
const preferences = usePreferencesStore();
const logoUrl = ref<string | null>(null);
watch([() => preferences.effectiveStyle, servername], async ([style, name]) => {
    if (style !== "ba") {
        logoUrl.value = null;
        return;
    }
    const url = await logoFor(name);
    if (preferences.effectiveStyle === "ba" && servername.value === name) logoUrl.value = url;
}, {immediate: true});
</script>
