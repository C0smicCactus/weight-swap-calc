<script>
    let { inventory = $bindable() } = $props();
    let expanded = $state(false);
</script>

<div class="inventory-card">
    <button class="toggle" onclick={() => expanded = !expanded}>
        📦 Plate Inventory (per side)
        <span>{expanded ? '▲' : '▼'}</span>
    </button>
    {#if expanded}
        <div class="items">
            {#each inventory as plate (plate.weight)}
                <label class="plate-item">
                    <span>{plate.weight} kg</span>
                    <input type="checkbox" bind:checked={plate.available} />
                </label>
            {/each}
        </div>
    {/if}
</div>

<style>
    .inventory-card { background: #333; border-radius: 8px; }
    .toggle {
        width: 100%; padding: 14px 16px; background: none; border: none;
        color: white; font-weight: bold; display: flex;
        justify-content: space-between; cursor: pointer;
    }
    .items { padding: 8px 16px; border-top: 1px solid #444; }
    .plate-item {
        display: flex; justify-content: space-between;
        padding: 10px 0; cursor: pointer; color: #eee;
    }
    input[type="checkbox"] { accent-color: #ff9800; width: 18px; height: 18px; }
</style>
