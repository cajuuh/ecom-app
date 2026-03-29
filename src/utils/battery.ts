export function getBatteryText(level: number | null, charging: boolean | null) {
  if (level === null || charging === null) {
    return "Bateria: verificando...";
  }

  const batteryPercent = Math.round(level * 100);

  if (charging) {
    return `Bateria: ${batteryPercent}% (carregando)`;
  }

  return `Bateria: ${batteryPercent}%`;
}
