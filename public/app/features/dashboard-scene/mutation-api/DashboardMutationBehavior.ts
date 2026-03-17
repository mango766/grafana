import { setDashboardMutationClient } from 'app/features/plugins/components/restrictedGrafanaApis/dashboardMutation/dashboardMutationApi';

import type { DashboardScene } from '../scene/DashboardScene';
import { onDashboardSceneActivation } from '../scene/DashboardSceneActivationHandlers';

import { DashboardMutationClient } from './DashboardMutationClient';

onDashboardSceneActivation((sceneObject) => {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
  const scene = sceneObject as unknown as DashboardScene;

  try {
    const client = new DashboardMutationClient(scene);
    setDashboardMutationClient(client);
  } catch (error) {
    console.error('Failed to register Dashboard Mutation API:', error);
  }

  return () => {
    setDashboardMutationClient(null);
  };
});
