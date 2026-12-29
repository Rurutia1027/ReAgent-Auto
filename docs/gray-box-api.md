# Gray-box API design

Gray-box E2E drives a page through locators and page objects, then checks backend state. UI success is not enough: a created user, uploaded document, or finished chat must also exist in the API, database, or cache that owns that state.

This document is the contract for the query and fixture layer. Page objects live in `src/pages/`. Locator inventory stays in `tests/e2e/pages/locators/` and is not part of the main suite.

## Current baseline

Already available in this repo:

- Product HTTP helpers: `src/helpers/api.ts`, `src/helpers/env.ts`
- Auth API coverage: `tests/api/auth.spec.ts`
- Login page object and login E2E: `src/pages/login.page.ts`, `tests/e2e/pages/login.spec.ts`
- Page objects for the locator-ready screens under `src/pages/` and `src/pages/admin/`

Not implemented yet:

- Fixture load / cleanup helpers
- Direct PostgreSQL readers
- Direct Redis readers
- Gray-box specs that assert UI + backend together

The automation repo still treats frontend and backend as external systems. It does not start Postgres, Redis, or the apps.

## Query order

Use the highest layer that can answer the assertion.

1. **Product API** — preferred. Same contract the UI uses. Example: after creating a user in `/admin/users`, call `GET /users`.
2. **Database** — when the API hides the field, soft-delete flag, chunk row, vector row, or audit payload.
3. **Redis** — when the assertion is about cache, stream cancel, or rate-limit state that no product API returns.

Do not query DB or Redis for data the product API already returns.

```text
UI action (page object)
  -> product API read
    -> DB read, only if API is insufficient
      -> Redis read, only if cache/stream state is the subject
```

## Environment

| Name | Purpose | Local default |
| --- | --- | --- |
| `BASE_URL` | Frontend | `http://127.0.0.1:5173` |
| `API_BASE_URL` | Backend, including `/api/ragent` | `http://127.0.0.1:9090/api/ragent` |
| `E2E_USERNAME` / `E2E_PASSWORD` | Admin account | from `.env` |
| `DATABASE_URL` | Postgres for gray-box reads | `postgres://postgres:postgres@127.0.0.1:5432/ragent` |
| `REDIS_URL` | Redis for gray-box reads | `redis://:123456@127.0.0.1:6379` |

Gray-box jobs must fail closed if `DATABASE_URL` or `REDIS_URL` is required by the spec and missing. Pure UI specs stay independent of those two variables.

## Planned helper layout

```text
src/helpers/env.ts              existing URL and credentials
src/helpers/api.ts              existing product API client
src/helpers/fixtures.ts         planned dataset load / cleanup
src/helpers/db.ts               planned Postgres readers
src/helpers/redis.ts            planned Redis readers
fixtures/                       planned JSON / markdown datasets
```

Helpers return plain data. Specs own assertions.

## Product API surface

Base path: `/api/ragent`. Auth header is the login token, same as current API specs.

### Auth and users

| Method | Path | Gray-box use |
| --- | --- | --- |
| `POST` | `/auth/login` | Obtain token |
| `POST` | `/auth/logout` | Session teardown |
| `GET` | `/user/me` | Current user after UI login |
| `GET` | `/users` | User list after admin UI create/search |
| `POST` | `/users` | Fixture user |
| `PUT` | `/users/{id}` | Fixture update |
| `DELETE` | `/users/{id}` | Fixture cleanup |
| `PUT` | `/user/password` | Password-change verification |

### Agent chat, current `/chat` engine

| Method | Path | Gray-box use |
| --- | --- | --- |
| `GET` | `/agent/v1/chat` | SSE chat, usually driven by UI |
| `POST` | `/agent/v1/chat/confirm` | Tool confirm |
| `POST` | `/agent/v1/stop` | Stop generation |
| `GET` | `/agent/v1/conversations` | Session list after UI chat |
| `GET` | `/agent/v1/conversations/{id}/messages` | Message persistence |
| `PUT` | `/agent/v1/conversations/{id}/title` | Rename |
| `DELETE` | `/agent/v1/conversations/{id}` | Cleanup |
| `POST` | `/agent/v1/conversations/batch-delete` | Bulk cleanup |
| `GET` | `/agent/v1/meta` | Engine metadata |

### Workflow chat

| Method | Path | Gray-box use |
| --- | --- | --- |
| `GET` | `/rag/v3/chat` | Workflow SSE |
| `POST` | `/rag/v3/stop` | Stop |
| `GET` | `/conversations` | Workflow sessions |
| `GET` | `/conversations/{id}/messages` | Workflow messages |
| `PUT` | `/conversations/{conversationId}` | Rename |
| `DELETE` | `/conversations/{conversationId}` | Cleanup |

### Knowledge, chunks, preview

| Method | Path | Gray-box use |
| --- | --- | --- |
| `GET/POST` | `/knowledge-base` | List / create KB |
| `GET/PUT/DELETE` | `/knowledge-base/{kb-id}` | KB detail and cleanup |
| `GET` | `/knowledge-base/{kb-id}/docs` | Document list after upload |
| `POST` | `/knowledge-base/{kb-id}/docs/upload` | Fixture document |
| `GET` | `/knowledge-base/docs/{docId}` | Document metadata |
| `GET` | `/knowledge-base/docs/{docId}/preview` | Preview page source |
| `GET` | `/knowledge-base/docs/{docId}/chunks` | Chunk list |
| `POST` | `/knowledge-base/docs/{doc-id}/chunk` | Trigger chunking |
| `PATCH` | `/knowledge-base/docs/{docId}/enable` | Enable document |
| `DELETE` | `/knowledge-base/docs/{doc-id}` | Cleanup |

### Admin domain APIs

| Area | Paths |
| --- | --- |
| Dashboard | `GET /admin/dashboard/overview`, `/performance`, `/trends` |
| Agents | `GET/POST /agents`, `PUT/DELETE /agents/{id}`, `POST /agents/{id}/activate`, `GET/PUT /agents/{id}/prompts...` |
| Skills | `GET/POST /agent-skills`, `GET/PUT/DELETE /agent-skills/{id}`, `POST /agent-skills/{id}/enabled` |
| Intent | `GET /intent-tree/trees`, `POST /intent-tree`, `PUT/DELETE /intent-tree/{id}` |
| Mappings | `GET/POST /mappings`, `GET/PUT/DELETE /mappings/{id}` |
| Sample questions | `GET/POST /sample-questions`, `GET /sample-questions/random` |
| Ingestion | `GET/POST /ingestion/pipelines`, `GET/POST /ingestion/tasks` |
| Traces | `GET /rag/traces/runs`, `GET /rag/traces/runs/{traceId}`, `/nodes` |
| Change logs | `GET /biz-change-logs`, `GET /biz-change-logs/{id}` |
| Settings | `GET /system/settings` |
| Graph | `GET /admin/kg/graph`, `GET /admin/kg/labels` |

## Fixture loading

Gray-box specs need named datasets, not leftover rows from manual clicking.

Each fixture file describes one scenario:

```json
{
  "id": "kb-preview-ready",
  "users": [{ "username": "e2e_kb_admin", "role": "admin" }],
  "knowledgeBases": [{ "name": "e2e-preview-kb" }],
  "documents": [{ "kb": "e2e-preview-kb", "file": "fixtures/docs/preview-ready.md" }]
}
```

Load rules:

- Prefix fixture names with `e2e-` so cleanup can find them.
- Create through product APIs whenever the API exists.
- Record created ids in a run ledger and delete them in `afterEach` / `afterAll`.
- Document upload waits until chunk status is ready before preview or chat assertions.
- Chat fixtures reuse one KB + one document; they do not rebuild the corpus per click.

Cleanup order: conversations -> documents -> knowledge bases -> mappings / sample questions / users created by the run. Never delete the shared `admin` account.

## Database reads

Postgres is the system of record. Gray-box readers are read-only. Writes go through product APIs so cache invalidation and audit logs still run.

| Table | Assert after |
| --- | --- |
| `t_user` | Login, user admin create/disable |
| `t_agent_conversation`, `t_agent_message` | Agent `/chat` send, rename, delete |
| `t_conversation`, `t_message` | Workflow chat |
| `t_knowledge_base` | KB create/rename/delete |
| `t_knowledge_document` | Upload, enable, preview |
| `t_knowledge_chunk` | Chunk, batch enable/disable |
| `t_knowledge_vector` | Chunk indexed into pgvector |
| `t_knowledge_document_chunk_log` | Chunk job finished or failed |
| `t_intent_node` | Intent tree / list edits |
| `t_query_term_mapping` | Mapping create; then Redis cache |
| `t_sample_question` | Sample question admin |
| `t_agent_profile`, `t_agent_prompt` | Agent admin |
| `t_agent_skill` | Skill admin |
| `t_ingestion_pipeline`, `t_ingestion_task` | Ingestion UI |
| `t_rag_trace_run`, `t_rag_trace_node` | Trace list/detail |
| `t_biz_change_log` | Any admin mutation that should audit |
| `t_agent_memory`, `t_agent_memory_cursor` | Long-term memory, later |
| `t_message_feedback` | Like / dislike, later |

Reader shape:

```ts
await db.userByUsername("e2e-user-1");
await db.agentConversation(conversationId);
await db.knowledgeDocument(docId);
await db.chunksByDoc(docId);
await db.changeLogs({ bizType: "USER", bizId });
```

Always filter `deleted = 0` unless the case is about soft delete.

## Redis reads

Redis is not a second database for business rows. Use it for cache and in-flight stream state.

| Key | Meaning | Gray-box use |
| --- | --- | --- |
| `ragent:intent:tree` | Intent tree cache | After intent edit, cache is rebuilt or dropped |
| `ragent:query-term:mappings` | Query-term mapping cache | After mapping save |
| `ragent:agent:enabled-skills:v1` | Enabled skills cache | After skill enable/disable |
| `ragent:agent:resolved-prompts:v2` | Resolved prompt cache | After prompt save |
| `ragent:stream:cancel:{taskId}` | User stop flag | After UI stop |
| `ragent:stream:owner:{taskId}` | Stream owner node | During an active SSE run |
| `ragent:stream:cancel` | Cancel topic | Not asserted directly; observe the cancel key |

Reader shape:

```ts
await redis.getJson("ragent:intent:tree");
await redis.exists("ragent:query-term:mappings");
await redis.streamCancel(taskId);
```

If a UI mutation should refresh cache, assert product API first, then Redis. A stale cache with a correct DB row is a gray-box failure.

## First gray-box flows

These are the first flows worth wiring after page objects:

1. **Login** — UI login, `GET /user/me`, `t_user` row for that username.
2. **Admin user create** — UI create, `GET /users`, `t_user`, `t_biz_change_log`.
3. **Knowledge upload to preview** — fixture KB + upload, document API, `t_knowledge_document`, `t_knowledge_chunk`, preview page.
4. **Agent chat persist** — UI send on `/chat`, conversation/message APIs, `t_agent_conversation` / `t_agent_message`.
5. **Stop generation** — UI stop, `POST /agent/v1/stop`, Redis `ragent:stream:cancel:{taskId}` while the run is active.
6. **Mapping cache** — UI save mapping, `GET /mappings`, `t_query_term_mapping`, Redis `ragent:query-term:mappings`.

## Out of scope for the first gray-box slice

- Direct writes to Postgres or Redis
- Production credentials
- Vector-store vendors other than local pgvector
- MCP demo order tables, unless a later agent-tool case needs them
- Replacing locator specs; those stay a separate visual inventory
