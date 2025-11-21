<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<nav class="bg-muted p-6">
  <div class="text-blue-600 flex gap-6">
    <a href="/">Home</a>
    <a href="/users">View Users</a>
    <a href="/contact">Contact</a>
  </div>
</nav>
{@render children()}
