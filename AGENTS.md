Go outside of this project and read ventura/docs/ai first!

## Ventura Frontend Modification Instructions
- This client project is being migrated from nestar-next to ventura-next

## Rules
- Preserve current project architecture

- Keep GraphQL/Apollo integration

- Do not rewrite the entire app

- Improve UI incrementally

## Backend Context
- Before making any changes, read:

- docs/ai/BACKEND_MIGRATION.md

- docs/ai/DECISIONS.md

- docs/ai/FRONTEND_MIGRATION.md and etc inside of ventura/docs/ai

## Workflow
- Analyze before editing.

 - Backend is running on port http://localhost:3007/graphql now.

- Make small incremental changes.

- Run typecheck after each phase.

- Do not remove working logic unless safely replaced.

- Update petoria/docs/ai/COMPLETED_TASKS.md after major changes.

## Package manager 

- use Yarn for all frontend commands.
- dont use npm or pmpm commands.
install dependencies with :
``` bash
yarn install
```