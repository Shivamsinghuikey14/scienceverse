// Identical ideal resistors, ideal supply; bulbs rendered as an illustrative power indicator.
export function circuitAnalysis({ voltage, resistance, topology }) {
  const v = Math.max(0, voltage),
    r = Math.max(1e-6, resistance);
  const open = topology === 3,
    series = topology === 1,
    parallel = topology === 2;
  const equivalent = open ? Infinity : series ? 2 * r : parallel ? r / 2 : r;
  const current = open ? 0 : v / equivalent;
  const lampVoltage = open ? 0 : series ? v / 2 : v;
  const branchCurrent = open ? 0 : lampVoltage / r;
  const lampPower = lampVoltage * branchCurrent;
  return {
    equivalent,
    current,
    lampVoltage,
    branchCurrent,
    lampPower,
    totalPower: v * current,
    open,
    series,
    parallel,
  };
}
