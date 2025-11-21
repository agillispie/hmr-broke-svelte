<script lang="ts">
  import { getUsers } from "./getUsers.remote";

  //const users = $derived(await getUsers());
</script>

<h1>User List</h1>
<ul>
  <!-- {#each users as user (user.id)}
    {@const isOdd = user.id % 2 === 1}
    <li class={isOdd ? "bg-muted" : "bg-transparent"}>
      {user.name} - {user.email}
    </li>
  {/each} -->
</ul>
