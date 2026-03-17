import type { SceneDeactivationHandler } from '@grafana/scenes';

type ActivationHandler = (scene: unknown) => SceneDeactivationHandler | void;

const handlers: ActivationHandler[] = [];

export function onDashboardSceneActivation(handler: ActivationHandler): void {
  handlers.push(handler);
}

function isDefined(value: SceneDeactivationHandler | void): value is SceneDeactivationHandler {
  return value != null;
}

export function runDashboardSceneActivationHandlers(scene: unknown): SceneDeactivationHandler {
  const deactivators = handlers.map((h) => h(scene)).filter(isDefined);
  return () => {
    deactivators.forEach((d) => d());
  };
}
