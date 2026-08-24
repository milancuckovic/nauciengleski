// tsx asks Node for the numeric user id when it creates its temporary folder.
// Windows has no geteuid(), so tsx falls back to os.userInfo().username. Some
// Node 24/Windows combinations currently report a misleading ENOMEM there.
// A process-local numeric id avoids that platform call; Unix keeps its native id.
if (process.platform === "win32" && typeof process.geteuid !== "function") {
  process.geteuid = () => 0;

  // tsx launches a child Node process; make the same guard available there.
  const preload = __filename;
  const currentOptions = process.env.NODE_OPTIONS ?? "";
  if (!currentOptions.includes(preload)) {
    process.env.NODE_OPTIONS = `${currentOptions} --require=${preload}`.trim();
  }
}
