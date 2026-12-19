# Specs

Spec 统一放在 `specs/spec-XXX-short-name/`，使用 `spec.md`、`plan.md`、`acceptance.md` 三个文件：

- `spec.md`：需求、范围、行为、边界条件、技术约束与可逐项检查的验收标准。
- `plan.md`：实施顺序、模块划分、数据流、接口、测试计划与风险。
- `acceptance.md`：独立验收结果，结论只能是 `PASS` 或 `FAIL`，并记录实际执行的验证。

验收未通过时，在新的实施中修复，再由新的独立验收重验，直到 `PASS` 或用户明确接受剩余问题。返工记录放在 `rework.md`，实施报告放在 `implementation.md`。`specs/_template/` 保留模板。
