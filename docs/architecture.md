# Skill architecture and trigger contract

## Core invariant

The installed distribution contains the entire accepted capability set. Context loading is separate from installation:

- **Included:** the module exists locally and may be selected at any time.
- **Discovered:** its short metadata is available to the router.
- **Loaded:** its full instructions enter the current context.
- **Executed:** the agent takes an action under the user's task authority and normal platform controls.

A module can therefore be included but dormant. Dormancy is a context optimization, not a product exclusion.

```mermaid
flowchart LR
    U[Task language] --> E[Evidence collector]
    P[Project files] --> E
    D[Dependencies and imports] --> E
    X[Explicit skill request] --> E

    E --> N[Negative-signal filter]
    N --> S[Scored candidate set]
    S --> B{Enough evidence?}
    B -- no --> K[Kernel only]
    B -- yes --> C[1 primary + up to 2 complements]

    K --> L[Load full instructions]
    C --> L
    L --> R[Read linked references/scripts only as needed]
    R --> A{Action authorized by task?}
    A -- advisory only --> O[Recommendation or code plan]
    A -- yes --> I[Implement]
    I --> V[Verify observable outcome]

    subgraph Distribution[Complete installed distribution]
      K0[9 clean-room kernel skills]
      V0[35 pinned Vercel skills]
      M0[8 original specialist modules]
    end

    Distribution -. metadata and bodies .-> E
```

## Layers

| Layer | Always present | Enters context when | Purpose |
|---|---:|---|---|
| Distribution | Yes | Never by itself | Complete, versioned capability inventory |
| Native entry metadata | Yes | Session skill discovery | Ten concise descriptions within the catalog budget |
| Router | On engineering work or explicit invocation | Broad engineering cue | Reconcile prompt and repository evidence |
| Kernel body | By native match | Its engineering decision is material | Stable judgment and delivery behavior |
| Specialist body | No | Score meets its threshold | Framework/domain-specific instructions |
| References/scripts | No | Selected body points to them | Deep details and deterministic checks |
| Execution | No | User intent and platform permit it | Make and verify actual changes |

## Trigger policy

Signals are additive and negative signals veto accidental matches.

- An explicit capability name or explicit greenfield framework choice is sufficient.
- In an existing repository, a framework specialist normally needs either one strong structural signal or two independent weak signal classes.
- Generic words such as “mobile,” “deploy,” or “frontend” open discovery but do not select a specific framework.
- A module marked `taskScoped` requires a strong task phrase or all-of cue. It ranks before incidental structural matches; its negative cues examine the task only. This keeps an agent-tool diagnosis from becoming a frontend audit just because the repository contains React. Generic AI words, dependencies, or documentation alone do not activate it.
- The router returns one primary module and no more than two complementary modules.
- Security or release guidance does not activate merely because code exists; it needs a threat, trust-boundary, production, release, incident, or explicit audit cue.
- Specialist loading is advisory. External writes, production deployments, account changes, and destructive actions remain separate decisions.

## ContractAgent examples

| Observed cues | Selected modules | Explicitly not inferred |
|---|---|---|
| “销售端做微信小程序” | `wechat-mini-program-frontend` + `frontend` | React Native, Expo, Vercel deployment |
| `app.json`, `project.config.json`, `miniprogramRoot` | `wechat-mini-program-frontend` | Generic web app |
| “监管端 Web，之后可能 Electron” | `web-interface-quality` + `frontend`; Electron remains a candidate | Next.js until dependencies/files say so |
| `expo` dependency + `.tsx` screens | `mobile-frontend` + `frontend` | WeChat Mini Program |
| `next` dependency + `app/**/page.tsx` | Vercel `nextjs` + `react-best-practices` | Mobile framework |
| “客户端” with no technical evidence | kernel discovery only; ask or inspect | Any particular client technology |

## Agent adaptation

`model-aware-agent-design` is a specialist capability, reached through the router or the ML entry. Its compact body links diagnosis, experiment design, interface patterns and source notes only when needed. It does not add an eleventh native entry or inject diagnostic instructions into product conversations.

Example: “模型总是反复调用工具失败，如何让 agent 适应模型？” selects this capability with methods and ML complements, even in a web application repository. “Build an AI dashboard” does not. The lexical router is a discovery aid; inspect the selected body against the actual task before applying it.

## Repository layout

```text
plugins/myai-engineering-skills/
├── .codex-plugin/plugin.json
├── skills/                         # ten native, low-metadata entry points
│   ├── engineering-router/
│   ├── methods/
│   ├── doctrine/
│   └── ... seven more kernel skills
├── capabilities/
│   ├── catalog.json                # normalized trigger registry
│   ├── original/                   # original specialist modules
│   └── vercel/                     # pinned Apache-2.0 upstream bodies
└── scripts/
    ├── route.mjs                   # read-only deterministic router
    └── validate.mjs                # structure and catalog validation
```
