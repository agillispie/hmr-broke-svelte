<script lang="ts">
  import ViewUsers from "$lib/view-users.svelte";
</script>

<h1>Get Users!</h1>
<svelte:boundary onerror={(e) => console.error(e)}>
  {#snippet pending()}
    Loading....
  {/snippet}

  <!-- <ViewUsers /> -->
</svelte:boundary>
