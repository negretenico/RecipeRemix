export const isMockEnabled = () => {
  return !!new URLSearchParams(globalThis.location?.search).get(
    "isMockEnabled"
  );
};
