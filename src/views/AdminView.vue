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
        <ul class="nav nav-tabs">
            <li class="nav-item" role="presentation">
                <a class="nav-link active" id="users_tab" data-bs-toggle="tab" data-bs-target="#users" type="button"
                   role="tab"
                   aria-controls="users" aria-selected="true">{{ $t("admin.users") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="config_tab" data-bs-toggle="tab" data-bs-target="#config"
                   type="button" role="tab" aria-controls="config" aria-selected="false">{{ $t("admin.config") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="make_users_tab" data-bs-toggle="tab" data-bs-target="#make_users" type="button"
                   role="tab"
                   aria-controls="make_users" aria-selected="false">{{ $t("admin.makeUsers") }}</a>
            </li>
        </ul>
        <div class="tab-content">
            <div id="users" class="tab-pane fade show active">
                <UsersTab v-if="loaded('#users')"/>
            </div>
            <div id="config" class="tab-pane fade">
                <ConfigTab v-if="loaded('#config')"/>
            </div>
            <div id="make_users" class="tab-pane fade">
                <MakeUsersTab v-if="loaded('#make_users')"/>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import useTab from "@/utils/tab";
import {onMounted} from "vue";
import UsersTab from "@/components/admin/UsersTab.vue";
import ConfigTab from "@/components/admin/ConfigTab.vue";
import MakeUsersTab from "@/components/admin/MakeUsersTab.vue";

const {init, loaded} = useTab();

onMounted(async () => {
    await init();
});
</script>