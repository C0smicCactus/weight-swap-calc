<script>
    let { weightA = $bindable(), weightB = $bindable() } = $props();
</script>

<div class="inputs">
    <div class="input-group">
        <label for="wa">Person A Weight (kg)</label>
        <input id="wa" type="number" bind:value={weightA} placeholder="e.g. 62.5" min="0" step="any" />
    </div>
    <div class="input-group">
        <label for="wb">Person B Weight (kg)</label>
        <input id="wb" type="number" bind:value={weightB} placeholder="e.g. 80" min="0" step="any" />
    </div>
</div>

<style>
    .inputs { display: flex; flex-direction: column; gap: 12px; }
    .input-group { display: flex; flex-direction: column; gap: 6px; }
    label { font-size: 0.85rem; font-weight: 600; color: #ccc; }
    input {
        padding: 14px; border-radius: 8px; border: none;
        background: #333; color: white; font-size: 1.2rem; font-weight: bold;
    }
    input:focus { outline: 2px solid #ff9800; }
</style>
