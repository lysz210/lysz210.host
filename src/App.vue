<template>
  <div class="content">
    <h1 class="text-red-50">Rsbuild with Vue</h1>
    <p>Start building amazing things with Rsbuild.</p>
    {{ locale }}
    <div>
      <SocialIcon
        v-for="social in SOCIALS_ICON_KEY"
        :key="social"
        :name="social"
        class="inline-block shrink-0"
      />
    </div>
    <Cv />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import Cv from 'cv/Cv';
import { SOCIALS_ICON_KEY, SocialIcon } from 'profile/components/icons/socials';

const { locale } = useI18n({ useScope: 'global' });
</script>

<style scoped>
.content {
  display: flex;
  min-height: 100vh;
  line-height: 1.1;
  text-align: center;
  flex-direction: column;
  justify-content: center;
}

.content h1 {
  font-size: 3.6rem;
  font-weight: 700;
}

.content p {
  font-size: 1.2rem;
  font-weight: 400;
  opacity: 0.5;
}
</style>
