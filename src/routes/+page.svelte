<script>
    import { defaultPlateInventory, computePartnerDelta } from '$lib/calculator.js';
    import BarSelector from '$lib/components/BarSelector.svelte';
    import Inventory from '$lib/components/Inventory.svelte';
    import WeightInputs from '$lib/components/WeightInputs.svelte';
    import Results from '$lib/components/Results.svelte';

    // Svelte 5 Reactive State Runes
    let barWeight = $state(20);
    let inventory = $state(defaultPlateInventory());
    let weightA = $state('');
    let weightB = $state('');

    // Svelte 5 Derived computation (auto-recalculates if any inputs change)
    let results = $derived(computePartnerDelta(weightA, weightB, barWeight, inventory));
</script>

<main class="app-container">
    <header>
        <h1>🏋️ Weight Swap Calc</h1>
    </header>
    
    <div class="content">
        <BarSelector bind:barWeight />
        <Inventory bind:inventory />
        <WeightInputs bind:weightA bind:weightB />
        
        {#if results}
            <Results {results} {barWeight} />
        {/if}
    </div>
</main>

<style>
    /* Global styles matching Flutter dark theme */
    :global(body) {
        background-color: #121212;
        color: white;
        font-family: system-ui, -apple-system, sans-serif;
        margin: 0;
        padding: 0;
    }
    .app-container {
        max-width: 600px;
        margin: 0 auto;
        padding: 1.5rem;
    }
    header h1 {
        text-align: center;
        font-size: 1.75rem;
        margin-bottom: 1.5rem;
    }
    .content {
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
    }
</style>

