export function defaultPlateInventory() {
    return [
        { weight: 25, available: true },
        { weight: 20, available: true },
        { weight: 15, available: true },
        { weight: 10, available: true },
        { weight: 5, available: true },
        { weight: 2.5, available: true },
        { weight: 1.25, available: true },
    ];
}

export function assignPlates(targetWeightPerSide, inventory) {
    const available = inventory
        .filter((p) => p.available)
        .sort((a, b) => b.weight - a.weight);

    if (available.length === 0 || targetWeightPerSide <= 0) {
        return {
            plates: {},
            achievedWeight: 0,
            exactMatch: targetWeightPerSide === 0,
            shortfall: Math.max(0, targetWeightPerSide)
        };
    }

    const plates = {};
    let remaining = targetWeightPerSide;
    let achieved = 0;

    for (const plate of available) {
        if (remaining <= 0) break;
        let count = Math.floor(remaining / plate.weight);
        if (count > 0) {
            count = Math.min(count, 100);
            plates[plate.weight] = count;
            achieved += plate.weight * count;
            remaining -= plate.weight * count;
        }
    }

    const exactMatch = remaining <= 0.0001;
    const shortfall = Math.max(0, remaining);

    return { plates, achievedWeight: achieved, exactMatch, shortfall };
}

export function computePartnerDelta(weightA, weightB, barWeight, inventory) {
    if (!weightA || !weightB || isNaN(weightA) || isNaN(weightB)) return null;

    const wA = parseFloat(weightA);
    const wB = parseFloat(weightB);

    // Auto-determine base (lighter) and top (heavier) weights
    const lighter = Math.min(wA, wB);
    const heavier = Math.max(wA, wB);

    if (lighter < barWeight) return { invalidBar: true };

    // 1. Calculate base plates for lighter person
    const lighterPlatePerSide = (lighter - barWeight) / 2.0;
    const baseAssignment = assignPlates(lighterPlatePerSide, inventory);

    // 2. Calculate transition plates for heavier person
    const heavierPlatePerSide = (heavier - barWeight) / 2.0;
    
    // We calculate delta based on what was ACTUALLY achieved by the base setup
    const deltaPerSide = heavierPlatePerSide - baseAssignment.achievedWeight;
    const deltaAssignment = assignPlates(deltaPerSide, inventory);

    const oddDistribution = hasOddDistribution(lighter, heavier, barWeight, inventory);

    return {
        lighterTotal: lighter,
        heavierTotal: heavier,
        invalidBar: false,
        oddDistribution,
        baseAssignment,
        deltaAssignment,
        deltaPerSide
    };
}

function hasOddDistribution(wA, wB, barWeight, inventory) {
    const hasSmallPlates = inventory.some(p => p.available && p.weight <= 1.25);
    for (const total of [wA, wB]) {
        if (total < barWeight) continue;
        const excess = total - barWeight;
        if (excess % 2 !== 0 && !hasSmallPlates) return true;
    }
    return false;
}
