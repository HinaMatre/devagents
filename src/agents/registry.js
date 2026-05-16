// ============================================================
// DEV AGENTS — Agent Registry
// ============================================================
// Centralized registry for all agent definitions.
// Auto-imports all agent configs from the /agents directory.
// ============================================================

const modules = import.meta.glob('./definitions/*.js', { eager: true });

const agents = Object.values(modules).map((mod) => mod.default);

export default agents;