# GitHub 重新上传源代码指南

## 问题
当前GitHub仓库里是3个zip文件，Render无法直接使用。需要上传源代码文件。

## 解决方案：使用GitHub网页版直接上传文件夹

### 步骤1：删除现有的zip文件

1. 访问：https://github.com/lumy13s572i054-byte/gemai-project
2. 点击 `backend.zip` 文件
3. 点击右上角的垃圾桶图标删除
4. 填写提交信息：`删除zip文件`
5. 点击 "Commit changes"
6. 重复以上步骤删除 `frontend-src.zip` 和 `config-files.zip`

### 步骤2：上传backend文件夹

1. 回到仓库主页
2. 点击 "Add file" → "Upload files"
3. 打开文件资源管理器 `E:\baoshi\backend`
4. 选择backend文件夹里的**所有文件和子文件夹**（不要选backend文件夹本身）：
   - `ai_modules` 文件夹
   - `config` 文件夹
   - `routers` 文件夹
   - `main.py` 文件
5. 拖拽到GitHub页面
6. 等待上传完成
7. 提交信息：`上传backend源代码`
8. 点击 "Commit changes"

### 步骤3：创建backend文件夹结构

由于GitHub不能直接上传空文件夹，我们需要：

1. 点击 "Add file" → "Create new file"
2. 在文件名输入框输入：`backend/main.py`
3. 这会自动创建backend文件夹
4. 然后把backend里的文件一个个上传进去

### 步骤4：上传其他文件

同样方式上传：
- `requirements.txt`
- `netlify.toml`
- `.gitignore`
- 其他配置文件

## 更简单的方法：使用命令行（如果Git已安装）

在VS Code终端执行：

```bash
# 删除之前的Git仓库
rm -rf .git

# 重新初始化
git init

# 添加所有文件（.gitignore会自动排除不需要的）
git add .

# 提交
git commit -m "上传完整源代码"

# 强制推送到GitHub
git remote add origin https://github.com/lumy13s572i054-byte/gemai-project.git
git branch -M main
git push -f origin main
```

注意：`git push -f` 会覆盖GitHub上的所有内容，请确认后再执行。
