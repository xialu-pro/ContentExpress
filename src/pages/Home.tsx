import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { WebsitePreview } from '../components/WebsitePreview';
import { EditorPanel } from '../components/EditorPanel';
import { PublishPipeline } from '../components/PublishPipeline';
import { VersionHistory } from '../components/VersionHistory';
import { LoginPage } from '../components/LoginPage';
import { useContentStore } from '../store';
import { I18nProvider } from '../i18n';

function EditorLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100">
      {/* 左侧导航 */}
      <Sidebar />

      {/* 中间 + 右侧主区域 */}
      <div className="flex flex-1 flex-col">
        {/* 顶部工具栏 */}
        <TopBar />

        {/* 顶部发布流水线 */}
        <PublishPipeline />

        {/* 预览区 + 编辑面板 */}
        <div className="flex flex-1 overflow-hidden">
          {/* 中央预览区 */}
          <main className="flex-1 overflow-y-auto bg-slate-100">
            <WebsitePreview />
          </main>

          {/* 右侧编辑面板（条件渲染） */}
          <EditorPanel />
        </div>
      </div>

      {/* 版本历史弹层 */}
      <VersionHistory />
    </div>
  );
}

export default function Home() {
  const isLoggedIn = useContentStore((s) => s.isLoggedIn);

  return (
    <I18nProvider>
      {isLoggedIn ? <EditorLayout /> : <LoginPage />}
    </I18nProvider>
  );
}
