<script lang="ts">
  let { title, count }: { title: string; count: number } = $props();
</script>

<article class="badge">
  <strong>{title}</strong>
  <span>{count}</span>
</article>
