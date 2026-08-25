<script>
    let { barWeight = $bindable() } = $props();
</script>

<div class="selector">
    <button class:active={barWeight === 20} onclick={() => barWeight = 20}>20 kg Bar</button>
    <button class:active={barWeight === 15} onclick={() => barWeight = 15}>15 kg Bar</button>
</div>

<style>
    .selector {
        display: flex;
        background: #333;
        border-radius: 8px;
        overflow: hidden;
    }
    button {
        flex: 1;
        padding: 12px;
        background: transparent;
        border: none;
        color: #888;
        font-weight: bold;
        cursor: pointer;
        transition: 0.2s;
    }
    button.active {
        background: #ff9800; /* Orange */
        color: #111;
    }
</style>
