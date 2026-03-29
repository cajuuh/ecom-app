import { useEffect, useState } from "react";
import * as Battery from "expo-battery";

type BatteryState = {
  level: number | null;
  charging: boolean | null;
};

export function useBatteryLevel(): BatteryState {
  const [state, setState] = useState<BatteryState>({
    level: null,
    charging: null,
  });

  useEffect(() => {
    const syncInitial = async () => {
      const level = await Battery.getBatteryLevelAsync();
      const batteryState = await Battery.getBatteryStateAsync();
      const charging = batteryState === Battery.BatteryState.CHARGING;

      setState({ level, charging });
    };

    void syncInitial();

    const levelSubscription = Battery.addBatteryLevelListener(
      ({ batteryLevel }) => {
        setState((previous) => ({
          ...previous,
          level: batteryLevel,
        }));
      },
    );

    const chargingSubscription = Battery.addBatteryStateListener(
      ({ batteryState }) => {
        const isCharging = batteryState === Battery.BatteryState.CHARGING;

        setState((previous) => ({
          ...previous,
          charging: isCharging,
        }));
      },
    );

    return () => {
      levelSubscription.remove();
      chargingSubscription.remove();
    };
  }, []);

  return state;
}
