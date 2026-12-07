<template>
  <div>
    <!-- Navbar -->
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <nav
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <a href="#" class="text-xl font-bold text-emerald-600">Lysz210</a>

        <!-- Desktop Links -->
        <ButtonGroup>
          <ButtonGroup>
            <Button
              v-for="social in socials"
              :key="social.name"
              variant="outline"
              class="icon-sm"
              as-child
            >
              <a :href="social.url" target="_blank" rel="noopener noreferrer">
                <SocialIcon :name="social.icon" :color="social.color" />
              </a>
            </Button>
          </ButtonGroup>

          <ButtonGroup>
            <Button
              variant="outline"
              class="relative overflow-hidden bg-cover bg-center bg-no-repeat text-white"
              :style="{ backgroundImage: `url(${currentFlag})` }"
              @click="locale = locale === 'it' ? 'en' : 'it'"
            ></Button>
          </ButtonGroup>
        </ButtonGroup>
      </nav>
    </header>
    <main class="grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <RouterView />
      <div class="fixed inset-x-0 bottom-10 pb-3 pointer-events-none z-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end">
          <div class="flex flex-col gap-3 pointer-events-auto">
            <CvDownloadBtn
              :show-label="false"
              class="bg-sky-800 text-white icon-lg rounded-full"
            />
          </div>
        </div>
      </div>
    </main>
    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200 mt-auto">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500"
      >
        <p>
          &copy; {{ new Date().getFullYear() }} — <strong>Lingyong Sun</strong>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages } from 'profile/me/personal_data';
import { SocialIcon } from 'profile/components/icons/socials';
import { computed } from 'vue';
import { ButtonGroup } from '@/components/ui/button-group';
import { Button } from '@/components/ui/button';
import CvDownloadBtn from 'cv/DownloadPdfBtn';
import { FLAGS } from './lib/flags';
import type { SupportedLocale } from './i18n';

const { locale } = useI18n({ useScope: 'global' });

const socials = computed(() => messages.en.socials);

const currentFlag = computed(() => FLAGS[locale.value as SupportedLocale]);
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
