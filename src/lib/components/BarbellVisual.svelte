<script>
    let { basePlatesMap, deltaPlatesMap, barWeight } = $props();

    // Convert map to ordered arrays [20, 20, 5]
    function getPlateArray(platesMap) {
        if (!platesMap) return [];
        return Object.entries(platesMap)
            .flatMap(([w, c]) => Array(c).fill(Number(w)))
            .sort((a, b) => b - a);
    }

    let basePlates = $derived(getPlateArray(basePlatesMap));
    let deltaPlates = $derived(getPlateArray(deltaPlatesMap));

    // Combine sequence from center of bar outwards (Largest Base -> Smallest Base -> Largest Delta -> Smallest Delta)
    let combinedSequence = $derived([
        ...basePlates.map(w => ({ w, type: 'base' })),
        ...deltaPlates.map(w => ({ w, type: 'delta' }))
    ]);

    // Calculate dynamic size of plate
    function getStyle(weight) {
        let height = 120, width = 26;
        if (weight >= 20) { height = 110; width = 24; }
        else if (weight >= 15) { height = 95; width = 22; }
        else if (weight >= 10) { height = 75; width = 18; }
        else if (weight >= 5) { height = 60; width = 16; }
        else if (weight >= 2.5) { height = 45; width = 14; }
        else { height = 35; width = 12; }
        return `height: ${height}px; width: ${width}px;`;
    }
</script>

<div class="visual-wrapper">
    <div class="legend">
        <div class="legend-item"><span class="dot base"></span> Base (Lighter)</div>
        <div class="legend-item"><span class="dot delta"></span> Transition (Heavier)</div>
    </div>

    <div class="bar-container">
        <!-- Left Sleeve -->
        <!-- row-reverse ensures the largest base plate is closest to the center shaft -->
        <div class="sleeve left">
            {#each combinedSequence as plate}
                <div class="plate {plate.type}" style={getStyle(plate.w)}>
                    <span class="label">{plate.w}</span>
                </div>
            {/each}
        </div>
        
        <!-- Center Shaft -->
        <div class="shaft">{barWeight}kg</div>
        
        <!-- Right Sleeve -->
        <div class="sleeve right">
            {#each combinedSequence as plate}
                <div class="plate {plate.type}" style={getStyle(plate.w)}>
                    <span class="label">{plate.w}</span>
                </div>
            {/each}
        </div>
    </div>
</div>

<style>
    .visual-wrapper {
        background: #1e1e1e;
        border-radius: 12px;
        padding: 16px;
        margin-bottom: 12px;
        border: 1px solid #333;
    }
    .legend {
        display: flex; justify-content: center; gap: 16px;
        margin-bottom: 16px; font-size: 0.85rem; color: #ccc;
    }
    .legend-item { display: flex; align-items: center; gap: 6px; }
    .dot { width: 12px; height: 12px; border-radius: 50%; }
    .dot.base { background: #2196f3; }
    .dot.delta { background: #f44336; }

    .bar-container {
        display: flex; align-items: center; justify-content: center;
        height: 120px; width: 100%; overflow-x: auto;
    }
    .sleeve {
        display: flex; align-items: center; height: 20px;
        background: silver; min-width: 60px; padding: 0 4px;
    }
    .sleeve.left { flex-direction: row-reverse; border-radius: 4px 0 0 4px; }
    .sleeve.right { border-radius: 0 4px 4px 0; }
    
    .shaft {
        min-width: 70px; height: 24px; background: #666;
        display: flex; align-items: center; justify-content: center;
        font-size: 10px; font-weight: bold; color: white;
        text-shadow: 1px 1px 2px black;
    }
    .plate {
        margin: 0 1px; border-radius: 4px;
        display: flex; align-items: center; justify-content: center;
        color: white; font-weight: bold; font-family: sans-serif;
        box-shadow: inset -2px 0 4px rgba(0,0,0,0.3);
    }
    .plate.base { background: #2196f3; border: 1px solid #1565c0; }
    .plate.delta { background: #f44336; border: 1px solid #c62828; }
    
    .label {
        font-size: 11px; transform: rotate(-90deg); user-select: none;
    }
</style>