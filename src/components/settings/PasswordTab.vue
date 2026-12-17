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
        <h3>{{ $t("settings.changePassword") }}</h3>
        <form v-my-submit="changePassword">
            <input type="hidden" name="action" value="change_password">
            <div class="mb-3">
                <label for="old_password" class="form-label">{{ $t("settings.oldPassword") }}</label>
                <input type="password" class="form-control" id="old_password" v-model="old_password"
                       :placeholder="$t('settings.oldPassword')"
                       required>
            </div>
            <div class="mb-3">
                <label for="new_password" class="form-label">{{ $t("auth.newPassword") }}</label>
                <input type="password" class="form-control" id="new_password" v-model="new_password"
                       :placeholder="$t('auth.newPassword')"
                       required
                       pattern="^.{6,}$">
            </div>
            <div class="mb-3">
                <label for="new_password_again" class="form-label">{{ $t("auth.newPasswordAgain") }}</label>
                <input type="password" class="form-control" id="new_password_again" :placeholder="$t('auth.newPasswordAgain')"
                       v-model="new_password_again" required>
            </div>
            <button class="btn btn-primary">{{ $t("settings.changePassword") }}</button>
        </form>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {ref} from "vue";
import {show_modal} from "@/utils/modal";
import {api} from "@/utils/tools";
import {useRouter} from "vue-router";

const router = useRouter();

const old_password = ref("");
const new_password = ref("");
const new_password_again = ref("");

async function changePassword() {
    if (new_password_again.value != new_password.value) {
        await show_modal(t("common.error"), t("settings.passwordMismatch"));
        return;
    }
    if (new_password.value.length < 6) {
        await show_modal(t("common.error"), t("settings.passwordTooShort"));
        return;
    }
    try {
        await api.put(`/accounts/settings/password`, {
            old_password: old_password.value,
            new_password: new_password.value,
        });
        await show_modal(t("common.success"), t("settings.passwordChanged"))
        await router.go(0);
    } catch (error) {
        await show_modal(t("common.failure"), error.message);
    }
}
</script>