<script>
    import BarbellVisual from './BarbellVisual.svelte';

    let { results, barWeight } = $props();

    function formatBasePlates(platesObj) {
        return Object.entries(platesObj)
            .sort(([w1], [w2]) => Number(w2) - Number(w1))
            .map(([weight, count]) => {
                const total = count * 2;
                return `Grab ${total} × ${weight} kg plates (${count} on each side)`;
            });
    }

    function formatDeltaPlates(platesObj) {
        return Object.entries(platesObj)
            .sort(([w1], [w2]) => Number(w2) - Number(w1))
            .map(([weight, count]) => {
                const total = count * 2;
                return `Add / Remove ${total} × ${weight} kg plates (${count} on each side)`;
            });
    }
</script>

<div class="results">
    {#if results.invalidBar}
        <div class="warning red">⚠️ Weight cannot be less than the bar ({barWeight} kg).</div>
    {:else}
        <!-- Barbell Visualization! -->
        <BarbellVisual 
            basePlatesMap={results.baseAssignment.plates} 
            deltaPlatesMap={results.deltaAssignment.plates} 
            barWeight={barWeight} 
        />

        {#if results.oddDistribution}
            <div class="warning orange">⚠️ Odd plate distribution detected. Weights may not balance evenly.</div>
        {/if}

        {#if !results.baseAssignment.exactMatch}
            <div class="warning amber">⚠️ Exact base weight achievable. Shortfall: {results.baseAssignment.shortfall} kg.</div>
        {/if}

        <!-- 1. Lighter Person Setup -->
        <div class="card base-card">
            <h3>🔵 Base Setup (Lighter: {results.lighterTotal} kg)</h3>
            <p class="subtitle">Keep these Blue plates on the bar at all times:</p>
            {#if Object.keys(results.baseAssignment.plates).length === 0}
                <p class="empty-plates">No plates needed (Bar only)</p>
            {:else}
                <ul>
                    {#each formatBasePlates(results.baseAssignment.plates) as line}
                        <li>{line}</li>
                    {/each}
                </ul>
            {/if}
        </div>

        <!-- 2. Heavier Person Transition -->
        {#if results.heavierTotal > results.lighterTotal}
            <div class="card delta-card">
                <h3>🔴 Transition (Heavier: {results.heavierTotal} kg)</h3>
                <p class="subtitle">Manage these Red plates for the heavier partner:</p>
                <ul>
                    {#each formatDeltaPlates(results.deltaAssignment.plates) as line}
                        <li>{line}</li>
                    {/each}
                </ul>
            </div>
        {:else if results.heavierTotal === results.lighterTotal && results.lighterTotal > 0}
            <div class="card ready-card">
                <h3>✅ Bar is ready!</h3>
                <p>You both lift the same weight. No transition needed.</p>
            </div>
        {/if}
    {/if}
</div>

<style>
    .results { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
    .warning { padding: 12px; border-radius: 8px; font-size: 0.9rem; font-weight: 500; }
    .warning.red { background: rgba(255, 82, 82, 0.15); border: 1px solid #ff5252; color: #ff5252; }
    .warning.orange { background: rgba(255, 171, 64, 0.15); border: 1px solid #ffab40; color: #ffab40; }
    .warning.amber { background: rgba(255, 193, 7, 0.15); border: 1px solid #ffc107; color: #ffc107; }

    .card { padding: 16px; border-radius: 12px; border: 2px solid transparent; background: #2a2a2a; }
    .card h3 { margin: 0 0 6px 0; font-size: 1.15rem; }
    .subtitle { margin: 0 0 12px 0; font-size: 0.85rem; color: #aaa; }
    ul { margin: 0; padding-left: 20px; color: #fff; }
    li { font-size: 1.05rem; padding: 4px 0; font-weight: 500; }

    .base-card { border-color: #2196f3; }
    .base-card h3 { color: #2196f3; }
    .delta-card { border-color: #f44336; }
    .delta-card h3 { color: #f44336; }
    .ready-card { border-color: #4caf50; text-align: center; }
    .ready-card h3 { color: #4caf50; }
    .empty-plates { color: #888; font-style: italic; }
</style>
