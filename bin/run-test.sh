#!/bin/sh 

# run via pages 
npx playwright test tests/e2e/locators --grep "LoginPage" --debug
npx playwright test tests/e2e/locators --grep "AgentChatPage" --debug
npx playwright test tests/e2e/locators --grep "ChatPage" --debug
npx playwright test tests/e2e/locators --grep "ChangeLogsPage" --debug
npx playwright test tests/e2e/locators --grep "DocPreviewPage" --debug
npx playwright test tests/e2e/locators --grep "NotFoundPage" --debug

# run via page inner test descritpion 
npx playwright test tests/e2e/locators --grep "AdminLayout" --debug
npx playwright test tests/e2e/locators --grep "DashboardPage" --debug
npx playwright test tests/e2e/locators --grep "AgentProfilePage" --debug
npx playwright test tests/e2e/locators --grep "AgentPromptPage" --debug
npx playwright test tests/e2e/locators --grep "AgentSkillPage" --debug
npx playwright test tests/e2e/locators --grep "AgentSkillEditPage" --debug
npx playwright test tests/e2e/locators --grep "KnowledgeListPage" --debug
npx playwright test tests/e2e/locators --grep "KnowledgeDocumentsPage" --debug
npx playwright test tests/e2e/locators --grep "KnowledgeChunksPage" --debug
npx playwright test tests/e2e/locators --grep "KnowledgeGraphPage" --debug
npx playwright test tests/e2e/locators --grep "IntentTreePage" --debug
npx playwright test tests/e2e/locators --grep "IntentListPage" --debug
npx playwright test tests/e2e/locators --grep "IntentEditPage" --debug
npx playwright test tests/e2e/locators --grep "IngestionPage" --debug
npx playwright test tests/e2e/locators --grep "list pipeline locators" --debug
npx playwright test tests/e2e/locators --grep "list task locators" --debug
npx playwright test tests/e2e/locators --grep "RagTracePage" --debug
npx playwright test tests/e2e/locators --grep "RagTraceDetailPage" --debug
npx playwright test tests/e2e/locators --grep "BizChangeLogPage" --debug
npx playwright test tests/e2e/locators --grep "QueryTermMappingPage" --debug
npx playwright test tests/e2e/locators --grep "UserListPage" --debug
npx playwright test tests/e2e/locators --grep "SampleQuestionPage" --debug
npx playwright test tests/e2e/locators --grep "SystemSettingsPage" --debug

npx playwright test tests/e2e/locators --list
npx playwright test tests/e2e/locators --headed --workers=1
npx playwright test tests/e2e/locators --grep "DashboardPage" --headed --workers=1 --trace on
npx playwright show-report


npx playwright test tests/e2e/locators --grep "LoginPage" --debug

npx playwright test tests/e2e/locators --grep "KnowledgeDocumentsPage" --debug

# pages test commands 


# flow test commands 

# login flow: whole file
npx playwright test tests/e2e/flow/login.flow.spec.ts --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --list

# login flow: one describe per run
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "valid credentials" --grep-invert "invalid credentials" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "invalid credentials" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "unauthenticated route guard" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "login localStorage" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "login API and DB consistency" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "login Sa-Token redis" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "member user authorization" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "deleted user session" --headed --workers=1
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "admin role revoked" --headed --workers=1

# login flow debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "valid credentials" --grep-invert "invalid credentials" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "invalid credentials" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "unauthenticated route guard" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "login localStorage" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "login API and DB consistency" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "login Sa-Token redis" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "member user authorization" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "deleted user session" --debug
npx playwright test tests/e2e/flow/login.flow.spec.ts --grep "admin role revoked" --debug