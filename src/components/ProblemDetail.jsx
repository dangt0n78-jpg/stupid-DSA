import React, { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Columns2,
  Rows2,
  Play,
  Send,
  Upload,
  Copy,
  Star,
  FileCode2,
  StickyNote,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Loader2,
  RotateCcw,
  Eye,
  Maximize2,
  Layers,
} from 'lucide-react';
import CodeEditor from './CodeEditor';
import { api, formatDateTime, VERDICT_META } from '../utils/api';

marked.setOptions({ breaks: true, gfm: true });

export default function ProblemDetail({
  code,
  meta,
  pendingEditorLoad,
  onClearPendingLoad,
  onBack,
  onSelectProblem,
  onDataChanged,
  onToggleBookmark,
  onInspectSubmission,
  onToast,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [leftTab, setLeftTab] = useState('statement'); // statement | note | solution
  const [layout, setLayout] = useState(meta?.profile?.layoutMode || 'split');
  const [language, setLanguage] = useState(meta?.profile?.defaultLanguage || 'cpp17');
  const [sourceCode, setSourceCode] = useState('');
  const [fontSize, setFontSize] = useState(14);

  const [rightTab, setRightTab] = useState('verdict'); // verdict | custom
  const [customInput, setCustomInput] = useState('');
  const [runResult, setRunResult] = useState(null);
  const [running, setRunning] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [lastSubmission, setLastSubmission] = useState(null);
  const [expandedTests, setExpandedTests] = useState({});

  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const [solutionData, setSolutionData] = useState(null);
  const [solutionUnlocked, setSolutionUnlocked] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  const draftTimer = useRef(null);
  const fileInputRef = useRef(null);

  const loadProblem = async (targetCode) => {
    setLoading(true);
    setLastSubmission(null);
    setRunResult(null);
    setSolutionData(null);
    setSolutionUnlocked(false);
    setLeftTab('statement');
    setExpandedTests({});
    try {
      const res = await api.getProblem(targetCode);
      setData(res);
      setNoteText(res.note || '');
      const firstSample = res.problem.samples?.[0]?.input ?? '';
      setCustomInput(firstSample);

      // Load saved draft or starter template (unless pending load from history modal)
      const langToUse =
        pendingEditorLoad && pendingEditorLoad.problemCode === targetCode
          ? pendingEditorLoad.language
          : language;
      if (pendingEditorLoad && pendingEditorLoad.problemCode === targetCode) {
        setLanguage(pendingEditorLoad.language);
        setSourceCode(pendingEditorLoad.sourceCode);
        onClearPendingLoad?.();
      } else {
        const saved = res.drafts?.[langToUse];
        setSourceCode(saved ?? meta?.templates?.[langToUse] ?? '');
      }
    } catch (e) {
      onToast?.('Lỗi tải đề bài: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblem(code);
  }, [code]);

  // Switch language -> restore saved draft or starter template
  const handleLanguageChange = (newLang) => {
    // Flush current draft first
    if (data?.problem?.code) {
      api.saveDraft({ problemCode: data.problem.code, language, sourceCode }).catch(() => {});
    }
    setLanguage(newLang);
    const existingDraft = data?.drafts?.[newLang];
    if (existingDraft != null) {
      setSourceCode(existingDraft);
    } else {
      setSourceCode(meta?.templates?.[newLang] || '');
    }
    api.updateProfile({ defaultLanguage: newLang }).catch(() => {});
  };

  // Auto-save draft debounced
  const handleCodeChange = (newVal) => {
    setSourceCode(newVal);
    if (data) {
      data.drafts = { ...(data.drafts || {}), [language]: newVal };
    }
    clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(() => {
      if (data?.problem?.code) {
        api.saveDraft({ problemCode: data.problem.code, language, sourceCode: newVal }).catch(() => {});
      }
    }, 900);
  };

  const handleUploadFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext === 'py') setLanguage('python3');
    else if (ext === 'java') setLanguage('java');
    else if (ext === 'c') setLanguage('c11');
    else if (ext === 'cpp' || ext === 'cc' || ext === 'cxx') setLanguage('cpp17');

    const reader = new FileReader();
    reader.onload = () => {
      handleCodeChange(String(reader.result || ''));
      onToast?.(`Đã nạp tệp ${file.name} vào trình soạn thảo`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleRunCustom = async (overrideInput) => {
    if (running || submitting) return;
    const inp = overrideInput !== undefined ? overrideInput : customInput;
    if (overrideInput !== undefined) setCustomInput(overrideInput);
    setRightTab('custom');
    setRunning(true);
    setRunResult(null);
    try {
      const res = await api.runCode({
        problemCode: code,
        language,
        sourceCode,
        customInput: inp,
      });
      setRunResult(res);
    } catch (e) {
      onToast?.('Lỗi chạy thử: ' + e.message);
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (submitting || running) return;
    setRightTab('verdict');
    setSubmitting(true);
    setLastSubmission(null);
    try {
      const res = await api.submitCode({
        problemCode: code,
        language,
        sourceCode,
      });
      const sub = res.submission;
      setLastSubmission(sub);
      // Auto-expand first failing test for immediate feedback
      const firstFail = (sub.testResults || []).find((t) => t.verdict !== 'AC');
      if (firstFail) {
        setExpandedTests({ [firstFail.index]: true });
      }
      // Refresh problem submissions & global stats
      const refreshed = await api.getProblem(code);
      setData((prev) => ({
        ...refreshed,
        drafts: { ...(refreshed.drafts || {}), [language]: sourceCode },
      }));
      onDataChanged?.();
      if (sub.verdict === 'AC') {
        onToast?.(`🎉 Accepted! Đạt ${sub.passedTests}/${sub.totalTests} test (${sub.runtimeMs} ms)`);
      } else {
        onToast?.(`Kết quả: ${sub.verdict} (${sub.passedTests}/${sub.totalTests} test)`);
      }
    } catch (e) {
      onToast?.('Lỗi chấm bài: ' + e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      await api.saveNote(code, noteText);
      onToast?.('Đã lưu ghi chú ôn tập');
    } finally {
      setSavingNote(false);
    }
  };

  const unlockSolution = async () => {
    try {
      const res = await api.getSolution(code);
      setSolutionData(res);
      setSolutionUnlocked(true);
    } catch (e) {
      onToast?.(e.message);
    }
  };

  const toggleLayout = () => {
    const next = layout === 'split' ? 'classic' : 'split';
    setLayout(next);
    api.updateProfile({ layoutMode: next }).catch(() => {});
  };

  const statementHtml = useMemo(() => {
    if (!data?.problem?.statement) return '';
    const fixed = data.problem.statement.replace(/(?:\.\.?\/|\/)?images\/problems\//g, './images/problems/');
    return marked.parse(fixed);
  }, [data?.problem?.statement]);

  const handleProseClick = (e) => {
    if (e.target.tagName === 'IMG' && e.target.src) {
      setLightboxImg(e.target.src);
    }
  };

  if (loading || !data) {
    return (
      <div className="card" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
        <Loader2 size={24} className="spin" />
        <div style={{ marginTop: 10 }}>Đang tải đề bài {code}...</div>
      </div>
    );
  }

  const { problem, prevCode, nextCode, submissions = [] } = data;
  const darkMode = !!meta?.profile?.darkMode;
  const showHiddenDiff = meta?.profile?.showHiddenDiff ?? true;
  const languages = meta?.languages || {};

  // Check if custom run matches sample 1
  const matchedSample = (problem.samples || []).find((s) => s.input === customInput);
  const customMatchedExpected =
    runResult &&
    runResult.verdict === 'OK' &&
    matchedSample &&
    runResult.stdout.trim().split(/\s+/).join(' ') ===
      matchedSample.output.trim().split(/\s+/).join(' ');

  return (
    <div>
      {/* Top Toolbar */}
      <div className="problem-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn" onClick={onBack}>
            <ArrowLeft size={15} /> Danh sách bài tập
          </button>
          <button
            className="btn btn-sm"
            disabled={!prevCode}
            onClick={() => prevCode && onSelectProblem(prevCode)}
            title={prevCode ? `Bài trước: ${prevCode}` : ''}
          >
            <ChevronLeft size={15} /> {prevCode || 'Đầu'}
          </button>
          <button
            className="btn btn-sm"
            disabled={!nextCode}
            onClick={() => nextCode && onSelectProblem(nextCode)}
            title={nextCode ? `Bài tiếp: ${nextCode}` : ''}
          >
            {nextCode || 'Cuối'} <ChevronRight size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn btn-sm"
            onClick={async () => {
              const res = await onToggleBookmark(problem.code);
              setData((prev) => ({ ...prev, bookmarked: res }));
            }}
          >
            <Star size={14} fill={data.bookmarked ? '#eab308' : 'none'} color={data.bookmarked ? '#eab308' : 'currentColor'} />
            {data.bookmarked ? 'Đã đánh dấu' : 'Đánh dấu ôn lại'}
          </button>
          <button className="btn btn-sm" onClick={toggleLayout}>
            {layout === 'split' ? <Rows2 size={14} /> : <Columns2 size={14} />}
            {layout === 'split' ? 'Giao diện Cổ điển CodePTIT' : 'Giao diện Chia đôi IDE'}
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className={layout === 'split' ? 'workspace-split' : 'workspace-classic'}>
        {/* LEFT: Statement Card */}
        <div className="card statement-card">
          <div className="statement-head">
            <h1 className="statement-code-title">
              <span>
                {problem.code} — {problem.title}
              </span>
              {data.status && (
                <span className={`verdict-badge ${(VERDICT_META[data.status] || VERDICT_META.WA).cls}`}>
                  {data.status}
                </span>
              )}
            </h1>
            <div className="meta-chips">
              <span className="meta-chip">{problem.topic}</span>
              <span className="meta-chip">
                Độ khó: <span className={`diff-pill diff-${problem.difficulty}`}>{problem.difficulty}</span>
              </span>
              <span className="meta-chip">
                <Clock size={13} /> Giới hạn thời gian: {(problem.timeLimitMs / 1000).toFixed(0)}s
              </span>
              <span className="meta-chip">
                <Cpu size={13} /> Bộ nhớ: {problem.memoryLimitKb} KB
              </span>
              <span className="meta-chip">
                <Layers size={13} /> {problem.testCount} bộ test ({problem.sampleCount} mẫu + {problem.hiddenCount} ẩn)
              </span>
            </div>
          </div>

          <div className="subtabs">
            <button
              className={`subtab ${leftTab === 'statement' ? 'active' : ''}`}
              onClick={() => setLeftTab('statement')}
            >
              <FileCode2 size={15} /> Đề bài
            </button>
            <button
              className={`subtab ${leftTab === 'note' ? 'active' : ''}`}
              onClick={() => setLeftTab('note')}
            >
              <StickyNote size={15} /> Ghi chú {noteText.trim() ? '•' : ''}
            </button>
            {problem.hasReferenceSolution && (
              <button
                className={`subtab ${leftTab === 'solution' ? 'active' : ''}`}
                onClick={() => setLeftTab('solution')}
              >
                <Lightbulb size={15} /> Code mẫu tham khảo
              </button>
            )}
          </div>

          <div className="statement-body">
            {leftTab === 'statement' && (
              <>
                {problem.fileInput && (
                  <div
                    style={{
                      padding: '8px 12px',
                      marginBottom: 12,
                      borderRadius: 6,
                      background: 'var(--tle-bg)',
                      color: 'var(--tle-text)',
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    Lưu ý: Hệ thống chấm hỗ trợ cả đọc chuẩn <code>stdin</code> lẫn đọc từ tệp <code>{problem.fileInput}</code>.
                  </div>
                )}

                <div
                  className="prose"
                  onClick={handleProseClick}
                  dangerouslySetInnerHTML={{ __html: statementHtml }}
                />

                {problem.hasImages && (
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: -4, marginBottom: 10 }}>
                    <Maximize2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    Nhấn vào hình ảnh minh họa để phóng to toàn màn hình
                  </div>
                )}

                {/* Classic CodePTIT 2-Column Examples Table */}
                {problem.samples && problem.samples.length > 0 && (
                  <div className="samples-section">
                    <div className="samples-heading">
                      <span>Ví dụ (Sample Input / Output)</span>
                    </div>
                    {problem.samples.map((s, idx) => (
                      <table key={idx} className="sample-table">
                        <thead>
                          <tr>
                            <th>
                              <div className="sample-th-inner">
                                <span>Input {problem.samples.length > 1 ? `#${idx + 1}` : ''}</span>
                                <div style={{ display: 'flex', gap: 5 }}>
                                  <button
                                    className="btn btn-sm"
                                    onClick={() => {
                                      navigator.clipboard.writeText(s.input || '');
                                      onToast?.('Đã sao chép Input mẫu');
                                    }}
                                  >
                                    <Copy size={12} /> Copy
                                  </button>
                                  <button
                                    className="btn btn-sm"
                                    onClick={() => handleRunCustom(s.input || '')}
                                    title="Chạy thử code hiện tại với Input này"
                                  >
                                    <Play size={12} /> Chạy thử
                                  </button>
                                </div>
                              </div>
                            </th>
                            <th>
                              <div className="sample-th-inner">
                                <span>Output {problem.samples.length > 1 ? `#${idx + 1}` : ''}</span>
                                <button
                                  className="btn btn-sm"
                                  onClick={() => {
                                    navigator.clipboard.writeText(s.output || '');
                                    onToast?.('Đã sao chép Output mẫu');
                                  }}
                                >
                                  <Copy size={12} /> Copy
                                </button>
                              </div>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <pre className="sample-pre">{s.input || '(Không có dữ liệu vào)'}</pre>
                            </td>
                            <td>
                              <pre className="sample-pre">{s.output || '(Trống)'}</pre>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    ))}
                  </div>
                )}
              </>
            )}

            {leftTab === 'note' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 13 }}>
                  Ghi lại ý tưởng thuật toán, độ phức tạp O(...), hoặc các trường hợp biên dễ nhầm để ôn lại trước kỳ thi.
                </p>
                <textarea
                  className="input"
                  style={{ height: 280, padding: 12, resize: 'vertical', lineHeight: 1.55 }}
                  placeholder="Ví dụ: Quy hoạch động O(N*K), chú ý modulo 1e9+7 và trường hợp N = 0..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-primary" disabled={savingNote} onClick={handleSaveNote}>
                    {savingNote ? 'Đang lưu...' : 'Lưu ghi chú'}
                  </button>
                </div>
              </div>
            )}

            {leftTab === 'solution' && (
              <div>
                {!solutionUnlocked ? (
                  <div style={{ textAlign: 'center', padding: '32px 16px' }}>
                    <Lightbulb size={36} color="#eab308" />
                    <h3 style={{ margin: '10px 0 6px' }}>Lời giải tham khảo (C++ AC)</h3>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 420, margin: '0 auto 16px' }}>
                      Hãy tự suy nghĩ và thử nộp bài trước nhé! Chỉ mở code mẫu khi bạn thật sự bí hoặc muốn đối chiếu cách cài đặt tối ưu.
                    </p>
                    <button className="btn btn-primary" onClick={unlockSolution}>
                      <Eye size={15} /> Mở xem code mẫu C++ đã kiểm chứng
                    </button>
                  </div>
                ) : (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <span className="topic-badge">C++17 AC đã kiểm chứng ({solutionData?.source})</span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          className="btn btn-sm"
                          onClick={() => {
                            navigator.clipboard.writeText(solutionData?.solutionCode || '');
                            onToast?.('Đã sao chép code mẫu');
                          }}
                        >
                          <Copy size={13} /> Sao chép
                        </button>
                        <button
                          className="btn btn-sm"
                          onClick={() => {
                            setLanguage('cpp17');
                            handleCodeChange(solutionData?.solutionCode || '');
                            onToast?.('Đã nạp code mẫu vào trình soạn thảo');
                          }}
                        >
                          Nạp vào Editor
                        </button>
                      </div>
                    </div>
                    <pre
                      className="sample-pre"
                      style={{
                        border: '1px solid var(--border)',
                        borderRadius: 6,
                        background: 'var(--bg-subtle)',
                        maxHeight: 500,
                      }}
                    >
                      {solutionData?.solutionCode}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Code Editor + Judge Panel */}
        <div className="card editor-card">
          <div className="editor-topbar">
            <div className="editor-controls">
              <select
                className="select"
                style={{ height: 32, fontWeight: 600 }}
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
              >
                {Object.values(languages).map((l) => (
                  <option key={l.id} value={l.id} disabled={!l.available}>
                    {l.label} {!l.available ? '(Chưa cài)' : ''}
                  </option>
                ))}
              </select>

              <select
                className="select"
                style={{ height: 32 }}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                title="Cỡ chữ trình soạn thảo"
              >
                {[12, 13, 14, 15, 16, 18].map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}px
                  </option>
                ))}
              </select>
            </div>

            <div className="editor-controls">
              <input
                ref={fileInputRef}
                type="file"
                accept=".cpp,.c,.cc,.cxx,.py,.java,.txt"
                style={{ display: 'none' }}
                onChange={handleUploadFile}
              />
              <button
                className="btn btn-sm"
                onClick={() => fileInputRef.current?.click()}
                title="Chọn tệp mã nguồn từ máy (giống nút Chọn tệp trên CodePTIT)"
              >
                <Upload size={13} /> Chọn tệp
              </button>
              <button
                className="btn btn-sm"
                onClick={() => {
                  handleCodeChange(meta?.templates?.[language] || '');
                  onToast?.('Đã khôi phục khung code mẫu');
                }}
                title="Chèn khung code mặc định"
              >
                <RotateCcw size={13} /> Khung mẫu
              </button>
            </div>
          </div>

          <CodeEditor
            value={sourceCode}
            onChange={handleCodeChange}
            language={language}
            darkMode={darkMode}
            fontSize={fontSize}
            onRunShortcut={() => handleRunCustom()}
            onSubmitShortcut={handleSubmit}
          />

          <div className="editor-actionbar">
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Phím tắt: <code>Ctrl+Enter</code> Chạy thử · <code>Ctrl+Shift+Enter</code> Nộp bài
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn"
                disabled={running || submitting}
                onClick={() => handleRunCustom()}
              >
                {running ? <Loader2 size={15} className="spin" /> : <Play size={15} />}
                Chạy thử
              </button>
              <button
                className="btn btn-primary"
                disabled={submitting || running}
                onClick={handleSubmit}
              >
                {submitting ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                {submitting ? 'Đang chấm bài...' : 'Nộp bài'}
              </button>
            </div>
          </div>

          {/* Judge Verdict / Custom Runner Tabs */}
          <div className="subtabs">
            <button
              className={`subtab ${rightTab === 'verdict' ? 'active' : ''}`}
              onClick={() => setRightTab('verdict')}
            >
              Kết quả chấm bài
              {lastSubmission && (
                <span
                  className={`verdict-badge ${(VERDICT_META[lastSubmission.verdict] || VERDICT_META.WA).cls}`}
                  style={{ marginLeft: 4 }}
                >
                  {lastSubmission.verdict}
                </span>
              )}
            </button>
            <button
              className={`subtab ${rightTab === 'custom' ? 'active' : ''}`}
              onClick={() => setRightTab('custom')}
            >
              Chạy thử Input tùy chỉnh
            </button>
          </div>

          <div className="result-panel">
            {rightTab === 'verdict' ? (
              submitting ? (
                <div style={{ padding: 22, textAlign: 'center', color: 'var(--text-muted)' }}>
                  <Loader2 size={22} className="spin" />
                  <div style={{ marginTop: 8, fontWeight: 600 }}>
                    Đang biên dịch & chấm trên {problem.testCount} bộ test...
                  </div>
                </div>
              ) : !lastSubmission ? (
                <div style={{ padding: 14, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                  Nhấn <strong>Nộp bài</strong> để biên dịch và chấm tự động qua toàn bộ {problem.testCount} bộ test ({problem.sampleCount} test ví dụ + {problem.hiddenCount} test ẩn).
                </div>
              ) : (
                <div>
                  <div className={`verdict-banner ${(VERDICT_META[lastSubmission.verdict] || VERDICT_META.WA).cls}`}>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 800 }}>
                        {(VERDICT_META[lastSubmission.verdict] || VERDICT_META.WA).full}
                      </div>
                      <div style={{ fontSize: 12.5, opacity: 0.9 }}>
                        Đạt {lastSubmission.passedTests}/{lastSubmission.totalTests} bộ test · Mã nộp #{lastSubmission.id}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 14, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13 }}>
                      <span>⏱ {lastSubmission.runtimeMs} ms</span>
                      <span>💾 {lastSubmission.memoryKb} KB</span>
                    </div>
                  </div>

                  {lastSubmission.compileError && (
                    <pre className="compile-err-pre">{lastSubmission.compileError}</pre>
                  )}

                  {lastSubmission.testResults && lastSubmission.testResults.length > 0 && (
                    <div className="test-grid">
                      {lastSubmission.testResults.map((tr) => {
                        const tm = VERDICT_META[tr.verdict] || VERDICT_META.WA;
                        const isOpen = !!expandedTests[tr.index];
                        const canExpand = tr.isSample || showHiddenDiff;
                        return (
                          <div key={tr.index} className="test-row">
                            <div
                              className="test-row-head"
                              onClick={() =>
                                canExpand &&
                                setExpandedTests((prev) => ({ ...prev, [tr.index]: !prev[tr.index] }))
                              }
                            >
                              <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                                {tr.verdict === 'AC' ? (
                                  <CheckCircle2 size={15} color="#16a34a" />
                                ) : (
                                  <XCircle size={15} color="#dc2626" />
                                )}
                                {tr.label}
                                {canExpand && (
                                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 500 }}>
                                    ({isOpen ? 'thu gọn' : 'xem chi tiết'})
                                  </span>
                                )}
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                                  {tr.runtimeMs} ms
                                </span>
                                <span className={`verdict-badge ${tm.cls}`}>{tm.label}</span>
                              </span>
                            </div>

                            {isOpen && canExpand && (
                              <div className="test-diff-grid">
                                <div className="io-box">
                                  <label>Input</label>
                                  <pre>{tr.inputPreview || '(trống)'}</pre>
                                </div>
                                <div className="io-box">
                                  <label>Đáp án chuẩn</label>
                                  <pre>{tr.expectedPreview || '(trống)'}</pre>
                                </div>
                                <div className="io-box">
                                  <label>Output của bạn</label>
                                  <pre>{tr.actualPreview || '(trống)'}</pre>
                                </div>
                                {tr.stderr && (
                                  <div className="io-box" style={{ gridColumn: '1 / -1' }}>
                                    <label>Stderr</label>
                                    <pre style={{ color: 'var(--wa-text)' }}>{tr.stderr}</pre>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Nạp nhanh:</span>
                  {(problem.samples || []).map((s, idx) => (
                    <button
                      key={idx}
                      className="btn btn-sm"
                      onClick={() => setCustomInput(s.input || '')}
                    >
                      Ví dụ {idx + 1}
                    </button>
                  ))}
                </div>

                <div className="test-diff-grid" style={{ padding: 0, border: 'none' }}>
                  <div className="io-box">
                    <label>Input chạy thử (stdin)</label>
                    <textarea
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="Nhập dữ liệu đầu vào tại đây..."
                    />
                  </div>
                  <div className="io-box">
                    <label>
                      Output thực thi{' '}
                      {runResult && (
                        <span style={{ marginLeft: 6, fontWeight: 700, color: customMatchedExpected ? 'var(--ac-text)' : 'var(--text-muted)' }}>
                          ({runResult.verdict} · {runResult.runtimeMs} ms
                          {customMatchedExpected ? ' · Khớp ví dụ ✓' : ''})
                        </span>
                      )}
                    </label>
                    {runResult?.compileError ? (
                      <pre className="compile-err-pre">{runResult.compileError}</pre>
                    ) : (
                      <pre style={{ minHeight: 110 }}>
                        {running
                          ? 'Đang chạy...'
                          : runResult
                          ? runResult.stdout || '(Không có output)'
                          : 'Nhấn "Chạy thử" (Ctrl+Enter) để xem kết quả.'}
                      </pre>
                    )}
                    {runResult?.stderr && (
                      <pre style={{ marginTop: 6, color: 'var(--wa-text)' }}>{runResult.stderr}</pre>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Classic CodePTIT Per-Problem Submission History Table */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-header">
          <h3 className="card-title">Lịch sử nộp bài — {problem.code}</h3>
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            {submissions.length} lần nộp gần nhất
          </span>
        </div>
        <div className="table-wrap">
          <table className="ptit-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>ID</th>
                <th style={{ width: 175 }}>Thời gian nộp</th>
                <th style={{ width: 100, textAlign: 'center' }}>Kết quả</th>
                <th style={{ width: 95, textAlign: 'center' }}>Số test</th>
                <th style={{ width: 100, textAlign: 'right' }}>Thời gian</th>
                <th style={{ width: 100, textAlign: 'right' }}>Bộ nhớ</th>
                <th style={{ width: 100, textAlign: 'center' }}>Ngôn ngữ</th>
                <th style={{ width: 80, textAlign: 'center' }}>Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>
                    Bạn chưa nộp bài nào cho câu này.
                  </td>
                </tr>
              ) : (
                submissions.map((s) => {
                  const vm = VERDICT_META[s.verdict] || VERDICT_META.WA;
                  return (
                    <tr key={s.id} className={s.verdict === 'AC' ? 'row-ac' : ''}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>#{s.id}</td>
                      <td style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{formatDateTime(s.submittedAt)}</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`verdict-badge ${vm.cls}`}>{vm.label}</span>
                      </td>
                      <td style={{ textAlign: 'center', fontWeight: 600 }}>
                        {s.passedTests}/{s.totalTests}
                      </td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{s.runtimeMs} ms</td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{s.memoryKb} KB</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="topic-badge">{s.languageLabel}</span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button className="btn btn-sm" onClick={() => onInspectSubmission(s.id)}>
                          <Eye size={13} /> Xem
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {lightboxImg && (
        <div className="modal-backdrop" onClick={() => setLightboxImg(null)}>
          <img
            src={lightboxImg}
            alt="Hình minh họa đề bài"
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
