import React, { useEffect, useState } from 'react';
import { X, Copy, Code2, Clock, Cpu, CheckCircle2, XCircle } from 'lucide-react';
import { api, formatDateTime, VERDICT_META } from '../utils/api';

export default function SubmissionModal({ submissionId, onClose, onLoadIntoEditor, showHiddenDiff = true }) {
  const [sub, setSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!submissionId) return;
    setLoading(true);
    api
      .getSubmission(submissionId)
      .then((res) => setSub(res.submission))
      .catch(() => setSub(null))
      .finally(() => setLoading(false));
  }, [submissionId]);

  if (!submissionId) return null;

  const copyCode = () => {
    if (!sub?.sourceCode) return;
    navigator.clipboard.writeText(sub.sourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const vmeta = sub ? VERDICT_META[sub.verdict] || VERDICT_META.WA : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <strong>Chi tiết bài nộp #{submissionId}</strong>
            {sub && (
              <>
                <span className="code-link">{sub.problemCode}</span>
                <span className={`verdict-badge ${vmeta.cls}`}>{vmeta.label}</span>
              </>
            )}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {loading ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>Đang tải...</div>
          ) : !sub ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--wa-text)' }}>Không tìm thấy bài nộp.</div>
          ) : (
            <>
              <div className="meta-chips">
                <span className="meta-chip">{sub.problemTitle}</span>
                <span className="meta-chip">{sub.languageLabel}</span>
                <span className="meta-chip">
                  <Clock size={13} /> {sub.runtimeMs} ms
                </span>
                <span className="meta-chip">
                  <Cpu size={13} /> {sub.memoryKb} KB
                </span>
                <span className="meta-chip">
                  Đạt {sub.passedTests}/{sub.totalTests} test
                </span>
                <span className="meta-chip">{formatDateTime(sub.submittedAt)}</span>
              </div>

              {sub.compileError && (
                <div>
                  <strong style={{ display: 'block', marginBottom: 6, color: 'var(--wa-text)' }}>
                    Lỗi biên dịch (Compile Error):
                  </strong>
                  <pre className="compile-err-pre">{sub.compileError}</pre>
                </div>
              )}

              {sub.testResults && sub.testResults.length > 0 && (
                <div>
                  <strong style={{ display: 'block', marginBottom: 8 }}>Kết quả từng bộ test:</strong>
                  <div className="test-grid">
                    {sub.testResults.map((tr) => {
                      const tm = VERDICT_META[tr.verdict] || VERDICT_META.WA;
                      const canShowDiff = tr.isSample || showHiddenDiff;
                      return (
                        <div key={tr.index} className="test-row">
                          <div className="test-row-head">
                            <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                              {tr.verdict === 'AC' ? (
                                <CheckCircle2 size={15} color="#16a34a" />
                              ) : (
                                <XCircle size={15} color="#dc2626" />
                              )}
                              {tr.label}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{tr.runtimeMs} ms</span>
                              <span className={`verdict-badge ${tm.cls}`}>{tm.label}</span>
                            </span>
                          </div>
                          {tr.verdict !== 'AC' && canShowDiff && tr.verdict !== 'SKIP' && (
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
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong>Mã nguồn đã nộp ({sub.languageLabel}):</strong>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-sm" onClick={copyCode}>
                      <Copy size={13} /> {copied ? 'Đã sao chép!' : 'Sao chép'}
                    </button>
                    {onLoadIntoEditor && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          onLoadIntoEditor(sub.problemCode, sub.language, sub.sourceCode);
                          onClose();
                        }}
                      >
                        <Code2 size={13} /> Mở lại trong Editor
                      </button>
                    )}
                  </div>
                </div>
                <pre className="sample-pre" style={{ border: '1px solid var(--border)', borderRadius: 6, background: 'var(--bg-subtle)', maxHeight: 340 }}>
                  {sub.sourceCode}
                </pre>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
