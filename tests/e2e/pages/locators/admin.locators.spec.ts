import { test } from "@playwright/test";

import { firstRecordId, listLocators, loginAsAdmin } from "./helpers";

test.describe("AdminLayout", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/users");
    await page.getByRole("heading", { name: "用户管理" }).waitFor();

    await listLocators({
      brand: page.getByRole("heading", { name: "Ragent AI 管理后台" }),
      subtitle: page.getByText("Knowledge Console"),
      dashboardLink: page.getByRole("link", { name: "Dashboard" }),
      agentsLink: page.getByRole("link", { name: "智能体管理" }),
      skillsLink: page.getByRole("link", { name: "技能管理" }),
      knowledgeLink: page.getByRole("link", { name: "知识库管理" }),
      knowledgeGraphLink: page.getByRole("link", { name: "知识图谱" }),
      intentGroupButton: page.getByRole("button", { name: "意图管理" }),
      intentTreeLink: page.getByRole("link", { name: "意图树配置" }),
      intentListLink: page.getByRole("link", { name: "意图列表" }),
      ingestionGroupButton: page.getByRole("button", { name: "数据通道" }),
      pipelineLink: page.getByRole("link", { name: "流水线管理" }),
      pipelineTaskLink: page.getByRole("link", { name: "流水线任务" }),
      mappingsLink: page.getByRole("link", { name: "关键词映射" }),
      tracesLink: page.getByRole("link", { name: "链路追踪" }),
      changeLogsLink: page.getByRole("link", { name: "审计日志" }),
      usersLink: page.getByRole("link", { name: "用户管理" }),
      sampleQuestionsLink: page.getByRole("link", { name: "示例问题" }),
      settingsLink: page.getByRole("link", { name: "系统设置" }),
      collapseSidebar: page.getByRole("button", { name: "收起侧边栏" }),
      toggleSidebar: page.getByRole("button", { name: "切换侧边栏" }),
      searchInput: page.getByPlaceholder("筛选知识库..."),
      searchShortcut: page.getByText("Ctrl K"),
      backToChat: page.getByRole("button", { name: "返回聊天" }),
      githubLink: page.getByRole("link", { name: "打开 GitHub 仓库" }),
      userMenu: page.getByRole("button", { name: "用户菜单" }),
      breadcrumbs: page.getByRole("navigation", { name: "面包屑" }),
      passwordDialogTitle: page.getByRole("heading", { name: "修改密码" }),
      currentPassword: page.getByPlaceholder("请输入当前密码"),
      newPassword: page.getByPlaceholder("请输入新密码"),
      confirmPassword: page.getByPlaceholder("再次输入新密码")
    });
  });
});

test.describe("DashboardPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/dashboard");
    await page.getByRole("heading", { name: "Agent 运行概览" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "Agent 运行概览" }),
      engineBadge: page.getByText("Agent · 自主执行"),
      timeRange: page.getByRole("group", { name: "统计时间范围" }),
      window24h: page.getByRole("button", { name: "24h" }),
      window7d: page.getByRole("button", { name: "7d" }),
      window30d: page.getByRole("button", { name: "30d" }),
      refreshStats: page.getByRole("button", { name: "刷新统计" }),
      trafficMetric: page.getByRole("group", { name: "流量度量" }),
      trafficMessages: page.getByRole("button", { name: "消息" }),
      trafficSessions: page.getByRole("button", { name: "新建会话" }),
      trafficUsers: page.getByRole("button", { name: "活跃用户" }),
      detailButtons: page.getByRole("button", { name: "查看详情" }),
      toolSearch: page.getByPlaceholder("搜索工具名称"),
      loadingStatus: page.getByRole("status", { name: "正在加载统计" })
    });
  });
});

test.describe("AgentProfilePage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/agents");
    await page.getByRole("heading", { name: "智能体管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "智能体管理" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新建智能体" }),
      promptButtons: page.getByRole("button", { name: "配置提示词" }),
      activateButtons: page.getByRole("button", { name: "设为生效" }),
      moreActions: page.getByRole("button", { name: "更多操作" }),
      nameInput: page.getByPlaceholder("如：智能客服 / 购物助手"),
      descriptionInput: page.getByPlaceholder("这个智能体面向什么场景")
    });
  });
});

test.describe("AgentPromptPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    const agentId = await firstRecordId("agents");
    await page.goto(`/admin/agents/${agentId}`);
    await page.getByRole("button", { name: "返回列表" }).waitFor();

    await listLocators({
      heading: page.locator("h1.admin-page-title"),
      backButton: page.getByRole("button", { name: "返回列表" }),
      copyDefault: page.getByRole("button", { name: "填入默认内容" }),
      revertButton: page.getByRole("button", { name: "撤销改动" }),
      saveButton: page.getByRole("button", { name: "保存" }),
      promptEditor: page.locator("textarea.agent-prompt-textarea"),
      emptyState: page.getByText("暂无可配置的提示词")
    });
  });
});

test.describe("AgentSkillPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/agent-skills");
    await page.getByRole("heading", { name: "技能管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "技能管理" }),
      searchInput: page.getByPlaceholder("搜索技能名称/标识/场景"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新建技能" })
    });
  });
});

test.describe("AgentSkillEditPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    const skillId = await firstRecordId("agent-skills?current=1&size=1");
    await page.goto(`/admin/agent-skills/${skillId}`);
    await page.getByRole("button", { name: "返回列表" }).waitFor();

    await listLocators({
      heading: page.locator("h1.admin-page-title"),
      backButton: page.getByRole("button", { name: "返回列表" }),
      saveButton: page.getByRole("button", { name: "保存" }),
      nameInput: page.getByPlaceholder("如：请假办理"),
      codeInput: page.getByPlaceholder("如：leave_apply"),
      sceneInput: page.getByPlaceholder("如：员工要提交请假申请时用这个技能；只查假期余额不必加载，直接用 leave_query"),
      contentHeading: page.getByRole("heading", { name: "技能正文" }),
      contentEditor: page.locator("textarea.agent-skill-textarea")
    });
  });
});

test.describe("KnowledgeListPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/knowledge");
    await page.getByRole("heading", { name: "知识库管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "知识库管理" }),
      subtitle: page.getByText("管理所有知识库及其文档"),
      searchInput: page.getByPlaceholder("搜索知识库名称"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新建知识库" }),
      editButtons: page.getByRole("button", { name: "编辑" }),
      deleteButtons: page.getByRole("button", { name: "删除" })
    });
  });
});

test.describe("KnowledgeDocumentsPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    const kbId = await firstRecordId("knowledge-base?current=1&size=1");
    await page.goto(`/admin/knowledge/${kbId}`);
    await page.getByRole("heading", { name: "文档管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "文档管理" }),
      backButton: page.getByRole("button", { name: "返回知识库" }),
      uploadButton: page.getByRole("button", { name: "上传文档" }),
      searchInput: page.getByPlaceholder("搜索文档名称"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      statusFilter: page.getByRole("combobox").filter({ hasText: "状态" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      moreButtons: page.getByTitle("更多")
    });
  });
});

test.describe("KnowledgeChunksPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    const kbId = await firstRecordId("knowledge-base?current=1&size=1");
    await page.goto(`/admin/knowledge/${kbId}/docs/missing-doc-id`);
    await page.getByRole("heading", { name: "分块管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "分块管理" }),
      backButton: page.getByRole("button", { name: "返回文档" }),
      createButton: page.getByRole("button", { name: "新建分块" }),
      enabledFilter: page.getByRole("combobox").filter({ hasText: "启用状态" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      batchEnable: page.getByRole("button", { name: "批量启用" }),
      batchDisable: page.getByRole("button", { name: "批量禁用" }),
      indexInput: page.getByPlaceholder("0、1...")
    });
  });
});

test.describe("KnowledgeGraphPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/knowledge-graph");
    await page.getByPlaceholder("搜索实体，回车聚焦其子图...").waitFor();

    await listLocators({
      searchInput: page.getByPlaceholder("搜索实体，回车聚焦其子图..."),
      scopeButton: page.getByTitle("按知识库 / 文档筛选"),
      resetButton: page.getByRole("button", { name: "全图" }),
      settingsButton: page.getByTitle("显示设置")
    });
  });
});

test.describe("IntentTreePage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/intent-tree");
    await page.getByRole("heading", { name: "意图树配置" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "意图树配置" }),
      subtitle: page.getByText("配置意图层级、类型和节点关系"),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createRootButton: page.getByRole("button", { name: "新建根节点" }),
      expandButtons: page.getByRole("button", { name: "展开节点" }),
      collapseButtons: page.getByRole("button", { name: "收起节点" }),
      createChildButton: page.getByRole("button", { name: "新建子节点" }),
      editNodeButton: page.getByRole("button", { name: "编辑节点" }),
      deleteNodeButton: page.getByRole("button", { name: "删除节点" })
    });
  });
});

test.describe("IntentListPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/intent-list");
    await page.getByRole("heading", { name: "意图列表" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "意图列表" }),
      searchInput: page.getByRole("textbox", { name: "搜索意图名称或ID" }),
      levelFilter: page.getByRole("combobox", { name: "层级筛选" }),
      typeFilter: page.getByRole("combobox", { name: "类型筛选" }),
      statusFilter: page.getByRole("combobox", { name: "状态筛选" }),
      parentFilter: page.getByRole("combobox", { name: "父节点筛选" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      clearFilters: page.getByRole("button", { name: "清空筛选" }),
      selectAll: page.getByRole("checkbox", { name: "全选当前页" })
    });
  });
});

test.describe("IntentEditPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    const intentId = await firstRecordId("intent-tree/trees");
    await page.goto(`/admin/intent-list/${intentId}/edit`);
    await page.getByRole("heading", { name: "编辑意图节点" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "编辑意图节点" }),
      backButton: page.getByRole("button", { name: "返回意图列表" }),
      nameInput: page.getByPlaceholder("例如：OA系统"),
      levelSelect: page.getByRole("combobox").filter({ hasText: "选择层级" }),
      typeSelect: page.getByRole("combobox").filter({ hasText: "选择类型" }),
      parentSelect: page.getByRole("combobox").filter({ hasText: "选择父节点" }),
      toolIdInput: page.getByPlaceholder("例如：sales_query"),
      descriptionInput: page.getByPlaceholder("节点语义说明与适用场景"),
      examplesInput: page.getByPlaceholder("每行一个示例问题"),
      rulesInput: page.getByPlaceholder("多意图场景下的规则补充"),
      promptInput: page.getByPlaceholder("场景专属完整提示词模板"),
      topKInput: page.getByPlaceholder("留空则使用全局 TopK"),
      enabledLabel: page.getByText("节点启用"),
      cancelButton: page.getByRole("button", { name: "取消" }),
      saveButton: page.getByRole("button", { name: "保存修改" })
    });
  });
});

test.describe("IngestionPage", () => {
  test("list pipeline locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/ingestion?tab=pipelines");
    await page.getByRole("heading", { name: "数据通道" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "数据通道" }),
      pipelinesTab: page.getByRole("button", { name: "流水线" }),
      tasksTab: page.getByRole("button", { name: "任务" }),
      pipelineTitle: page.getByText("通道流水线"),
      searchInput: page.getByPlaceholder("搜索流水线名称"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新建流水线" })
    });
  });

  test("list task locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/ingestion?tab=tasks");
    await page.getByRole("button", { name: "新建任务" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "数据通道" }),
      pipelinesTab: page.getByRole("button", { name: "流水线" }),
      tasksTab: page.getByRole("button", { name: "任务" }),
      taskTitle: page.getByText("通道任务"),
      statusFilter: page.getByRole("combobox").filter({ hasText: "任务状态" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      uploadButton: page.getByRole("button", { name: "上传文件" }),
      createButton: page.getByRole("button", { name: "新建任务" })
    });
  });
});

test.describe("RagTracePage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/traces");
    await page.getByRole("heading", { name: "链路追踪" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "链路追踪" }),
      searchInput: page.getByPlaceholder("搜索 Trace Id"),
      searchButton: page.getByRole("button", { name: "查询" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      emptyState: page.getByText("暂无链路数据")
    });
  });
});

test.describe("RagTraceDetailPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/traces/missing-trace-id");
    await page.getByRole("link", { name: "返回列表" }).waitFor();

    await listLocators({
      loadingText: page.getByText("加载链路详情中..."),
      listLink: page.getByRole("link", { name: "链路追踪" }),
      backLink: page.getByRole("link", { name: "返回列表" }),
      refreshButton: page.getByRole("button", { name: "刷新" })
    });
  });
});

test.describe("BizChangeLogPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/change-logs");
    await page.getByRole("heading", { name: "变更审计" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "变更审计" }),
      subtitle: page.getByText("查看业务数据的新增、修改、删除、启用与禁用记录"),
      bizTypeFilter: page.getByRole("combobox", { name: "业务类型筛选" }),
      operationFilter: page.getByRole("combobox", { name: "操作类型筛选" }),
      resultFilter: page.getByRole("combobox", { name: "结果筛选" }),
      bizIdInput: page.getByPlaceholder("业务 ID"),
      operatorInput: page.getByPlaceholder("操作人"),
      beginDate: page.locator('input[type="date"]').nth(0),
      endDate: page.locator('input[type="date"]').nth(1),
      searchButton: page.getByRole("button", { name: "查询" }),
      resetButton: page.getByRole("button", { name: "重置" }),
      emptyState: page.getByText("暂无变更审计日志")
    });
  });
});

test.describe("QueryTermMappingPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/mappings");
    await page.getByRole("heading", { name: "关键词映射管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "关键词映射管理" }),
      searchInput: page.getByPlaceholder("搜索原始词/目标词"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新增映射" }),
      sourceInput: page.getByPlaceholder("用户输入的原始关键词"),
      targetInput: page.getByPlaceholder("归一化后的目标关键词"),
      priorityInput: page.getByPlaceholder("数值越小优先级越高"),
      remarkInput: page.getByPlaceholder("可选备注信息")
    });
  });
});

test.describe("UserListPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/users");
    await page.getByRole("heading", { name: "用户管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "用户管理" }),
      searchInput: page.getByPlaceholder("搜索用户名或角色"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新增用户" }),
      editButtons: page.getByRole("button", { name: "编辑" }),
      usernameInput: page.getByPlaceholder("请输入用户名"),
      roleSelect: page.getByRole("combobox").filter({ hasText: "请选择角色" }),
      avatarInput: page.getByPlaceholder("可选，填写头像 URL")
    });
  });
});

test.describe("SampleQuestionPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/sample-questions");
    await page.getByRole("heading", { name: "示例问题管理" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "示例问题管理" }),
      searchInput: page.getByPlaceholder("搜索标题/描述/问题"),
      searchButton: page.getByRole("button", { name: "搜索" }),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      createButton: page.getByRole("button", { name: "新增示例" }),
      titleInput: page.getByPlaceholder("例如：任务拆解"),
      descriptionInput: page.getByPlaceholder("例如：把目标拆成可执行步骤与优先级"),
      questionInput: page.getByPlaceholder("请输入示例问题内容")
    });
  });
});

test.describe("SystemSettingsPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/admin/settings");
    await page.getByRole("heading", { name: "系统配置" }).waitFor();

    await listLocators({
      heading: page.getByRole("heading", { name: "系统配置" }),
      subtitle: page.getByText("当前进程配置的只读视图，包含配置文件与启动参数；修改后需重启服务"),
      refreshButton: page.getByRole("button", { name: "刷新" }),
      architectureSection: page.getByText("架构选型"),
      engineCard: page.getByText("执行引擎"),
      vectorCard: page.getByText("向量库")
    });
  });
});
