import { COMMON_PLATFORMS, PLATFORMS, labelOf } from '../constants';

const commonPlatform = ({ platform, platformOtherName }) =>
  platform === 'OTHER' &&
  COMMON_PLATFORMS.find(
    ({ label }) => label.toLowerCase() === platformOtherName?.trim().toLowerCase(),
  );

// Saved application -> the option to preselect in the form.
export function platformChoice(application) {
  return commonPlatform(application)?.value ?? application.platform;
}

// Form values -> the platform fields the API accepts. A common platform is sent as OTHER + its name.
export function toPlatformFields({ platform, platformOtherName }) {
  const common = COMMON_PLATFORMS.find(({ value }) => value === platform);
  if (common) return { platform: 'OTHER', platformOtherName: common.label };
  return { platform, platformOtherName: platform === 'OTHER' ? platformOtherName.trim() : null };
}

// Display text: a main label, plus a second line for a platform the user typed in.
export function platformLabels(application) {
  const common = commonPlatform(application);
  if (common) return { label: common.label };
  return {
    label: labelOf(PLATFORMS, application.platform),
    detail: application.platform === 'OTHER' ? application.platformOtherName : undefined,
  };
}

export function platformText(application) {
  const { label, detail } = platformLabels(application);
  return detail ? `${label} · ${detail}` : label;
}
