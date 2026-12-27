---
title: "语音智能体与图像生成"
project: "AI 前瞻会议"
conference: "OpenAI DevDay 2026"
type: "conference-session"
status: "官方摘要已整理"
source_type: "OpenAI 官方场次简介及配套技术资料"
english_title: "Building with GPT-Live and Image Generation"
speaker: "官方场次简介未列出演讲者"
reviewed: "2026-12-24"
source: ["https://openai.com/devday/2026/", "https://developers.openai.com/api/docs/guides/voice-agents", "https://developers.openai.com/api/docs/guides/image-generation"]
tags: ["会议演讲", "OpenAI"]
---
# 语音智能体与图像生成

> [!summary] 证据状态
> 官方摘要已整理。场次简介与配套资料分别标明来源。

## 核心观点

1. 场次简介介绍 GPT-Live 在持续对话中协调后台工作、生成图像，强调委派、延迟、打断和请求变化。
2. 配套语音文档区分 GPT-Live 的全双工交互与独立后端、Realtime API 的单会话语音推理，以及可逐段控制的语音流水线。应用仍负责权限和业务记录。
3. 配套图像文档说明 Responses API 可调用图像生成工具，支持生成与编辑；多轮编辑应保存必要的上下文。

## 实践启示

- 对语音入口先明确中断后后台任务是否继续、如何取消，以及结果怎样回传。
- 把高风险工具调用和记录写入放在有权限检查的业务层。
- 为图像编辑保留版本和明确的编辑目标，分别测量响应延迟与任务完成率。

## 风险与证据限制

场次页仅为简介。架构与 API 细节来自独立配套文档，不能视为现场逐字内容。延迟、费用、模型可用性需按实际配置验证；未观看回放。

## 来源

- [官方资料 1](https://openai.com/devday/2026/)
- [官方资料 2](https://developers.openai.com/api/docs/guides/voice-agents)
- [官方资料 3](https://developers.openai.com/api/docs/guides/image-generation)

