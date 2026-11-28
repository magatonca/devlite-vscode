<script setup lang="ts">
defineProps<{ title: string; count: number }>();
</script>

<template>
  <article class="badge">
    <strong>{{ title }}</strong>
    <span>{{ count }}</span>
  </article>
</template>
