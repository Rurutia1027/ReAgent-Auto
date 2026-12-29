#!/bin/sh 

# run via pages 
npx playwright test tests/e2e/pages/locators --grep "LoginPage" --debug
npx playwright test tests/e2e/pages/locators --grep "AgentChatPage" --debug
npx playwright test tests/e2e/pages/locators --grep "ChatPage" --debug
npx playwright test tests/e2e/pages/locators --grep "ChangeLogsPage" --debug
npx playwright test tests/e2e/pages/locators --grep "DocPreviewPage" --debug
npx playwright test tests/e2e/pages/locators --grep "NotFoundPage" --debug

# run via page inner test descritpion 
npx playwright test tests/e2e/pages/locators --grep "AdminLayout" --debug
npx playwright test tests/e2e/pages/locators --grep "DashboardPage" --debug
npx playwright test tests/e2e/pages/locators --grep "AgentProfilePage" --debug
npx playwright test tests/e2e/pages/locators --grep "AgentPromptPage" --debug
npx playwright test tests/e2e/pages/locators --grep "AgentSkillPage" --debug
npx playwright test tests/e2e/pages/locators --grep "AgentSkillEditPage" --debug
npx playwright test tests/e2e/pages/locators --grep "KnowledgeListPage" --debug
npx playwright test tests/e2e/pages/locators --grep "KnowledgeDocumentsPage" --debug
npx playwright test tests/e2e/pages/locators --grep "KnowledgeChunksPage" --debug
npx playwright test tests/e2e/pages/locators --grep "KnowledgeGraphPage" --debug
npx playwright test tests/e2e/pages/locators --grep "IntentTreePage" --debug
npx playwright test tests/e2e/pages/locators --grep "IntentListPage" --debug
npx playwright test tests/e2e/pages/locators --grep "IntentEditPage" --debug
npx playwright test tests/e2e/pages/locators --grep "IngestionPage" --debug
npx playwright test tests/e2e/pages/locators --grep "list pipeline locators" --debug
npx playwright test tests/e2e/pages/locators --grep "list task locators" --debug
npx playwright test tests/e2e/pages/locators --grep "RagTracePage" --debug
npx playwright test tests/e2e/pages/locators --grep "RagTraceDetailPage" --debug
npx playwright test tests/e2e/pages/locators --grep "BizChangeLogPage" --debug
npx playwright test tests/e2e/pages/locators --grep "QueryTermMappingPage" --debug
npx playwright test tests/e2e/pages/locators --grep "UserListPage" --debug
npx playwright test tests/e2e/pages/locators --grep "SampleQuestionPage" --debug
npx playwright test tests/e2e/pages/locators --grep "SystemSettingsPage" --debug

npx playwright test tests/e2e/pages/locators --list
npx playwright test tests/e2e/pages/locators --headed --workers=1
npx playwright test tests/e2e/pages/locators --grep "DashboardPage" --headed --workers=1 --trace on
npx playwright show-report


npx playwright test tests/e2e/pages/locators --grep "LoginPage" --debug

npx playwright test tests/e2e/pages/locators --grep "KnowledgeDocumentsPage" --debug