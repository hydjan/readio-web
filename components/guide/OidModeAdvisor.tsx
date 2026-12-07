import React, { useState } from 'react';
import { Check, Sparkles, Cpu, Table, SlidersHorizontal, Info } from 'lucide-react';
import { OID_SCENARIOS, OidScenario } from './GuideData';

const OidModeAdvisor: React.FC = () => {
  const [viewMode, setViewMode] = useState<'advisor' | 'table'>('advisor');

  // Interactive resource checkboxes
  const [hasTextLayer, setHasTextLayer] = useState(true);
  const [audioKind, setAudioKind] = useState<'full' | 'sliced' | 'none'>('full');
  const [hasSrtOrJson, setHasSrtOrJson] = useState(true);
  const [hasSyncJson, setHasSyncJson] = useState(false);
  const [hasSlicedTranscript, setHasSlicedTranscript] = useState(true);

  const matchScenario = (): OidScenario | null => {
    if (audioKind === 'none') return null;

    if (audioKind === 'sliced') {
      if (hasSlicedTranscript) {
        return OID_SCENARIOS.find((s) => s.id === 'F')!;
      }
      return OID_SCENARIOS.find((s) => s.id === 'G')!;
    }

    // audioKind === 'full'
    if (hasTextLayer && hasSrtOrJson) return OID_SCENARIOS.find((s) => s.id === 'A')!;
    if (hasTextLayer && !hasSrtOrJson && hasSyncJson) return OID_SCENARIOS.find((s) => s.id === 'B')!;
    if (!hasTextLayer && hasSrtOrJson) return OID_SCENARIOS.find((s) => s.id === 'D')!;
    if (!hasTextLayer && !hasSrtOrJson) return OID_SCENARIOS.find((s) => s.id === 'C')!;
    return OID_SCENARIOS.find((s) => s.id === 'E')!;
  };

  const matched = matchScenario();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-4 bg-gradient-to-r from-slate-50 via-brand-50/40 to-amber-50/40 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            <Sparkles size={18} className="text-brand-600" />
            什么资源该用什么铺码模式？（场景 A ~ G 选型指南）
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            勾选您手头现有的配套文件，实时匹配最佳方案，或切换查看全场景对照表
          </p>
        </div>

        <div className="inline-flex bg-slate-200/70 p-1 rounded-xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('advisor')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'advisor'
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal size={14} />
            交互式选型
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'table'
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table size={14} />
            完整对照表 (A~G)
          </button>
        </div>
      </div>

      {viewMode === 'advisor' ? (
        <div className="p-5 md:p-6 space-y-6">
          {/* Step 1: Resource Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* PDF type */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                1. PDF 是否有文本层？
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setHasTextLayer(true)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-between ${
                    hasTextLayer
                      ? 'bg-brand-50 border-brand-400 text-brand-800 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span>有可选中文本层（或已 OCR）</span>
                  {hasTextLayer && <Check size={14} className="text-brand-600" />}
                </button>
                <button
                  type="button"
                  onClick={() => setHasTextLayer(false)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-between ${
                    !hasTextLayer
                      ? 'bg-brand-50 border-brand-400 text-brand-800 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span>纯扫描图片 PDF（无文本层）</span>
                  {!hasTextLayer && <Check size={14} className="text-brand-600" />}
                </button>
              </div>
            </div>

            {/* Audio kind */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                2. 配套音频形式？
              </div>
              <div className="space-y-2">
                {[
                  { id: 'full' as const, label: '整段伴读音频（书籍名.mp3）' },
                  { id: 'sliced' as const, label: '已切割音频目录（.书籍名_audio/）' },
                  { id: 'none' as const, label: '暂无配套音频（纯版面草稿）' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAudioKind(opt.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-between ${
                      audioKind === opt.id
                        ? 'bg-brand-50 border-brand-400 text-brand-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {audioKind === opt.id && <Check size={14} className="text-brand-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Auxiliary timeline */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                3. 字幕 / 时间轴配套？
              </div>
              {audioKind === 'full' && (
                <div className="space-y-2.5">
                  <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer bg-white p-2.5 rounded-lg border border-slate-200 hover:border-brand-300">
                    <input
                      type="checkbox"
                      checked={hasSrtOrJson}
                      onChange={(e) => setHasSrtOrJson(e.target.checked)}
                      className="mt-0.5 rounded text-brand-600 focus:ring-brand-500"
                    />
                    <span>
                      <strong>.json（词级优先）</strong> 或 <strong>.srt（句级）</strong>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer bg-white p-2.5 rounded-lg border border-slate-200 hover:border-brand-300">
                    <input
                      type="checkbox"
                      checked={hasSyncJson}
                      onChange={(e) => setHasSyncJson(e.target.checked)}
                      className="mt-0.5 rounded text-brand-600 focus:ring-brand-500"
                    />
                    <span>
                      <strong>.sync.json</strong> 音画同步文件
                    </span>
                  </label>
                </div>
              )}

              {audioKind === 'sliced' && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setHasSlicedTranscript(true)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-between ${
                      hasSlicedTranscript
                        ? 'bg-teal-50 border-teal-400 text-teal-800'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <span>目录内含同名 .txt 或 .srt 逐字稿</span>
                    {hasSlicedTranscript && <Check size={14} className="text-teal-600" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasSlicedTranscript(false)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all flex items-center justify-between ${
                      !hasSlicedTranscript
                        ? 'bg-violet-50 border-violet-400 text-violet-800'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <span>仅有 .mp3 切片，无逐字稿</span>
                    {!hasSlicedTranscript && <Check size={14} className="text-violet-600" />}
                  </button>
                </div>
              )}

              {audioKind === 'none' && (
                <p className="text-xs text-slate-500 leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
                  当同目录既没有整段 <code className="font-mono">.mp3</code> 也没有{' '}
                  <code className="font-mono">.书籍名_audio/</code> 时，两个音频来源均禁用，仍可按所选方案先生成纯铺码框草稿预览版面。
                </p>
              )}
            </div>
          </div>

          {/* Step 2: Matched Result Card */}
          {matched ? (
            <div className="rounded-2xl border-2 border-brand-200 bg-gradient-to-br from-brand-50/60 via-white to-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${matched.tagColor}`}
                  >
                    {matched.title}
                  </span>
                  <span className="text-sm font-bold text-slate-800">{matched.subtitle}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    matched.needFfmpeg
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  <Cpu size={13} />
                  {matched.needFfmpeg ? '需要 FFmpeg' : '全程免 FFmpeg'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-3">
                <div className="bg-white rounded-xl p-3 border border-slate-200/80">
                  <span className="text-slate-400 font-semibold block mb-1">推荐音频来源</span>
                  <span className="text-slate-800 font-bold">{matched.audioSource}</span>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-200/80">
                  <span className="text-slate-400 font-semibold block mb-1">默认 / 推荐铺码方案</span>
                  <span className="text-brand-700 font-bold">{matched.recommendedMode}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">系统规则：</strong>
                  {matched.rules}
                </p>
                <p>
                  <strong className="text-slate-800">效果与建议：</strong>
                  {matched.advice}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-xs text-amber-800">
              <Info size={16} className="shrink-0 mt-0.5 text-amber-600" />
              <p>
                <strong>无音频草稿模式：</strong>两个音频来源均处于禁用状态；此时仍可按所选铺码方案先生成不含音频的纯铺码框草稿工程以预览版面，待准备好音频后再补绑。
              </p>
            </div>
          )}

          {/* Quick Scenario Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-400 mr-1">快速查看全部场景：</span>
            {OID_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                  matched?.id === s.id
                    ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand-300'
                }`}
              >
                场景 {s.id}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-3 px-4 font-bold whitespace-nowrap">场景与资源组合</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">音频来源</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">推荐 / 默认方案</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">FFmpeg</th>
                <th className="py-3 px-4 font-bold">系统规则与实用建议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {OID_SCENARIOS.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/80 transition-colors align-top">
                  <td className="py-3.5 px-4 min-w-[200px]">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold border mb-1.5 ${s.tagColor}`}
                    >
                      {s.title}
                    </span>
                    <p className="text-slate-700 leading-relaxed">{s.resources}</p>
                  </td>
                  <td className="py-3.5 px-4 min-w-[130px] font-medium text-slate-800">
                    {s.audioSource}
                  </td>
                  <td className="py-3.5 px-4 min-w-[150px] font-semibold text-brand-700">
                    {s.recommendedMode}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        s.needFfmpeg
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {s.needFfmpeg ? '需要' : '免 FFmpeg'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 min-w-[260px] text-slate-600 leading-relaxed space-y-1">
                    <p>
                      <strong className="text-slate-700">规则：</strong>
                      {s.rules}
                    </p>
                    <p>
                      <strong className="text-slate-700">建议：</strong>
                      {s.advice}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OidModeAdvisor;
