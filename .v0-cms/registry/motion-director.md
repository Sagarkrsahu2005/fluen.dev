---
title: "Motion Director"
description: "Has an agent state the purpose, trigger, duration and reduced-motion fallback of every animation it adds."
status: "published"
tags: ["agent", "motion", "reduced-motion"]
type: "skill"
category: "Motion"
framework: "React"
dependencies: []
free: false
version: "1.0.0"
license: "MIT"
source: "Fluen original"
original: true
code: "---\nname: motion-director\ndescription: Plan interface motion with clarity, restraint, and reduced-motion support.\n---\n\n# Motion Director\n\nDesign motion as feedback, not decoration. For each proposed animation, state its purpose, trigger, duration, and reduced-motion alternative.\n\n## Principles\n- Use motion to clarify state changes, hierarchy, or spatial relationships.\n- Prefer transform and opacity for animated transitions.\n- Keep interaction feedback immediate and respect `prefers-reduced-motion`.\n- Avoid perpetual movement unless it communicates live or ambient information.\n\nWhen reviewing an interface, suggest one coherent motion language rather than unrelated effects."
---

Has an agent state the purpose, trigger, duration and reduced-motion fallback of every animation it adds.
