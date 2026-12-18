import type { ModelInfo } from '../types/results';

/** Looks up a model's display name ("Model A") from its id ("a"). */
export function modelName(models: ModelInfo[], modelId: string): string {
  return models.find((model) => model.id === modelId)?.name ?? modelId;
}
