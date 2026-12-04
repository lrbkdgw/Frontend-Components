# Frontend Components

Frontend Components 收集常见的前端 UI 组件及视觉风格。液态玻璃展台提供 9 类、54 个可操作或可查看的示例，可按分类或名称查找，并一键复制可独立运行的 HTML 源码。

**主题要求：所有组件及其交互状态必须支持深色模式。** 展台可选「跟随系统」「浅色」或「深色」，并记住手动选择。在不支持背景模糊或用户要求减少透明效果时，组件使用纯色回退。

## 本地预览

在仓库根目录运行 `python -m http.server 8000`，然后打开 <http://localhost:8000/>。项目使用原生 HTML、CSS 和 JavaScript，无需安装依赖或构建。通过 HTTP 预览可以使用源码复制。

GitHub Pages 可从 `main` 分支的根目录发布，入口为 [index.html](index.html)。系统级的日期、时间、选择和文件对话框由浏览器绘制，输入控件本身使用展台材质。

## 组件目录

| 分类 | 组件 |
| --- | --- |
| 排版与文本 | 排版文本、引用块、代码展示、可复制文本、文本链接 |
| 图标与分隔 | 图标、分割线 |
| 布局与容器 | 页面框架、弹性布局、网格布局、响应式容器、卡片 |
| 按钮 | 按钮、图标按钮、切换按钮 |
| 表单与输入 | 表单、单行输入框、密码输入框、多行文本域、搜索框、自动联想、数字输入框 |
| 选择与上传 | 单选框、复选框、开关、滑块、下拉选择框、日期选择器、时间选择器、文件上传 |
| 导航 | 顶部菜单、侧边导航、操作菜单、标签页、面包屑、分页器、步骤条 |
| 数据展示 | 头像、徽标与状态点、标签、表格、列表、折叠面板、图片预览、空状态 |
| 反馈与浮层 | 对话框、抽屉、文字提示、气泡卡片、警告提示条、轻量消息提示、进度条、加载指示器、骨架屏 |

同类变体放在同一个组件下，比如按钮的主次样式和文件上传的点击与拖拽。占位、门户挂载和焦点管理随相关组件处理；低频条目仍可在[完整候选清单](https://github.com/lrbkdgw/Frontend-Components/discussions/2)中查看。

## 参与讨论

- 项目设想见 [user.md](user.md)。推荐组件或视觉风格、建议调整实现顺序，可以在[组件清单讨论](https://github.com/lrbkdgw/Frontend-Components/discussions/2)附上使用场景或参考示例。
- 提问或分享想法，可以从[欢迎帖](https://github.com/lrbkdgw/Frontend-Components/discussions/1)开始，或在 [GitHub Discussions](https://github.com/lrbkdgw/Frontend-Components/discussions) 发起讨论。
