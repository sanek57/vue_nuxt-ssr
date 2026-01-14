<template>
  <div class="bg-gray-50 min-h-dvh p-2">
    <NuxtLayout>
      <NuxtPage> </NuxtPage>
    </NuxtLayout>
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
