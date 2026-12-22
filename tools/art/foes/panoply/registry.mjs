// Which kinds are knights on the new bones, and what the shared passes need of them: rig (body, clips) and, for those with
// special techniques, bake(page, names) -> their nine-key clips (techs.mjs). No imports: the shared painters read it without a cycle.
export const KNIGHTS = new Map();
export const enlist = (rigs, more = {}) => { for (const [id, rig] of Object.entries(rigs)) KNIGHTS.set(id, { rig, ...(more[id] || {}) }); };
