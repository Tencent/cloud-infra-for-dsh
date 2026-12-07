export const STYLE_ID = 'cloud-infra-for-dsh-style'

/** Colors for every plugin surface and the ECharts theme, light and dark. */
export const TOKENS_LIGHT = `--ci-primary:#006eff;--ci-text:rgba(0,0,0,0.9);--ci-strong:#000;--ci-label:rgba(0,0,0,0.4);--ci-weak:rgba(0,0,0,0.25);
--ci-bg:#fff;--ci-bg-sub:#f3f4f7;--ci-hover:#f3f4f7;--ci-border:#e7eaef;--ci-border-strong:#cfd5de;
--ci-success:#0abf5b;--ci-warning:#ff7200;--ci-danger:#e54545;
--ci-info-bg:#d5e7ff;--ci-info-fg:#002da0;--ci-success-bg:#d8f5e4;--ci-success-fg:#077a3c;
--ci-warning-bg:#ffe8d5;--ci-warning-fg:#b04c00;--ci-danger-bg:#fde1e1;--ci-danger-fg:#b42323;
--ci-shadow:0 2px 4px 0 rgba(54,58,80,0.32)`

const TOKENS_DARK = `--ci-primary:#2684ff;--ci-text:rgba(211,222,235,0.9);--ci-strong:#fff;--ci-label:rgba(211,222,235,0.6);--ci-weak:rgba(211,222,235,0.4);
--ci-bg:#1e222d;--ci-bg-sub:#262f3e;--ci-hover:#262f3e;--ci-border:#344158;--ci-border-strong:#435373;
--ci-success:#2fc78a;--ci-warning:#f59a3e;--ci-danger:#d27c7e;
--ci-info-bg:#0c2a66;--ci-info-fg:#6eadff;--ci-success-bg:#0d3b25;--ci-success-fg:#4ed591;
--ci-warning-bg:#4a2a0b;--ci-warning-fg:#ffa75c;--ci-danger-bg:#4a1d1f;--ci-danger-fg:#f08a8c;
--ci-shadow:0 0 1px 0 #000`

export const CSS = `
[data-step-process-body]:has(.ci-view){max-height:none;overflow:visible}
.ci-root{${TOKENS_LIGHT};color:var(--ci-text);font-size:12px;line-height:1.5;min-width:0}
body[data-ds-dark-theme] .ci-root{${TOKENS_DARK}}
.ci-root *{box-sizing:border-box;corner-shape:round}
.ci-tool{border-radius:8px;overflow:hidden;margin:4px 0 8px;border:1px solid var(--ci-border);background:var(--ci-bg)}
.ci-tool-head{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;cursor:pointer;user-select:none;min-width:0;background:transparent;border:0;width:100%;font:inherit;color:inherit;text-align:left}
.ci-tool-head:hover{background:var(--ci-hover)}
.ci-tool-title{font-weight:700;color:var(--ci-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-tool-sub{color:var(--ci-label);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
.ci-tool-body{border-top:1px solid var(--ci-border);padding:12px}
.ci-chev{width:12px;height:12px;flex:none;color:var(--ci-label);transition:transform .15s}
.ci-chev.open{transform:rotate(90deg)}
.ci-meta{display:flex;flex-wrap:wrap;gap:6px 20px;color:var(--ci-label);margin-bottom:10px}
.ci-meta b{color:var(--ci-text);font-weight:400;margin-left:8px}
.ci-pre{border-radius:6px;margin:0;padding:10px 12px;background:var(--ci-bg-sub);color:var(--ci-text);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.6;white-space:pre-wrap;word-break:break-all}
.ci-more{appearance:none;border:0;background:transparent;color:var(--ci-primary);cursor:pointer;font:inherit;padding:6px 0 0}
.ci-more:hover{text-decoration:underline}
.ci-err{color:var(--ci-danger);white-space:pre-wrap;word-break:break-word}
.ci-hint{margin:0;color:var(--ci-label)}
.ci-view{padding:2px 0}
.ci-view-title{font-size:16px;font-weight:700;color:var(--ci-strong);margin:2px 0 12px}
.ci-col{display:flex;flex-direction:column;gap:16px;min-width:0}
.ci-grow{flex:1}
.ci-nowrap{white-space:nowrap}
.ci-note{color:var(--ci-label);margin-top:8px}
.ci-empty{text-align:center;color:var(--ci-label);padding:20px 0}
[data-approval-scroll] [class*=_headline]{white-space:pre-line}

.ci-t-strong{color:var(--ci-strong)}
.ci-t-label{color:var(--ci-label)}
.ci-t-weak{color:var(--ci-weak)}
.ci-t-primary{color:var(--ci-primary)}
.ci-t-success{color:var(--ci-success)}
.ci-t-warning{color:var(--ci-warning)}
.ci-t-danger{color:var(--ci-danger)}

.ci-card{background:var(--ci-bg);border:1px solid var(--ci-border);border-radius:8px;padding:16px 20px;min-width:0}
.ci-card-head{margin-bottom:12px}
.ci-card-title{font-size:14px;font-weight:700;color:var(--ci-strong)}
.ci-card-sub{color:var(--ci-label);margin-top:4px}

.ci-tag{display:inline-flex;align-items:center;height:20px;padding:0 8px;margin:1px 4px 1px 0;border-radius:4px;white-space:nowrap;flex:none;background:var(--ci-bg-sub);color:var(--ci-text)}
.ci-tag-info{background:var(--ci-info-bg);color:var(--ci-info-fg)}
.ci-tag-success{background:var(--ci-success-bg);color:var(--ci-success-fg)}
.ci-tag-warning{background:var(--ci-warning-bg);color:var(--ci-warning-fg)}
.ci-tag-danger{background:var(--ci-danger-bg);color:var(--ci-danger-fg)}
.ci-status{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.ci-dot{width:6px;height:6px;border-radius:50%;flex:none;background:var(--ci-weak)}
.ci-dot-info{background:var(--ci-primary)}
.ci-dot-success{background:var(--ci-success)}
.ci-dot-warning{background:var(--ci-warning)}
.ci-dot-danger{background:var(--ci-danger)}
.ci-spin{display:inline-block;width:12px;height:12px;flex:none;vertical-align:-2px;border:1.5px solid currentColor;border-right-color:transparent;border-radius:50%;opacity:.7;animation:ci-spin .8s linear infinite}
@keyframes ci-spin{to{transform:rotate(360deg)}}

.ci-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 16px;border:1px solid var(--ci-border-strong);border-radius:4px;background:var(--ci-bg);color:var(--ci-text);font:inherit;white-space:nowrap;cursor:pointer}
.ci-btn:hover:not(:disabled){border-color:var(--ci-primary);color:var(--ci-primary)}
.ci-btn:disabled{opacity:.5;cursor:not-allowed}
.ci-btn-primary,.ci-btn-primary:hover:not(:disabled){background:var(--ci-primary);border-color:var(--ci-primary);color:#fff}
.ci-btn-danger,.ci-btn-danger:hover:not(:disabled){background:var(--ci-danger);border-color:var(--ci-danger);color:#fff}
.ci-btn-primary:hover:not(:disabled),.ci-btn-danger:hover:not(:disabled){filter:brightness(1.1)}
.ci-btn-link{height:auto;padding:0;border:0;background:none;color:var(--ci-primary)}
.ci-btn-link:hover:not(:disabled){text-decoration:underline}
.ci-btn-link+.ci-btn-link{margin-left:12px}
.ci-btn-link.ci-danger{color:var(--ci-danger)}
.ci-btns{display:flex;gap:8px;flex-wrap:wrap}

.ci-input{height:30px;width:320px;max-width:100%;padding:0 10px;border:1px solid var(--ci-border-strong);border-radius:4px;background:var(--ci-bg);color:var(--ci-text);font:inherit;outline:none}
.ci-input:focus{border-color:var(--ci-primary)}
.ci-input::placeholder{color:var(--ci-weak)}
.ci-search{position:relative;display:inline-flex;align-items:center}
.ci-search .ci-input{width:220px;padding-right:28px}
.ci-search-clear{position:absolute;right:4px;width:20px;height:20px;border:0;background:none;color:var(--ci-label);font-size:14px;line-height:1;cursor:pointer}
.ci-check{display:inline-flex;align-items:center;gap:6px;min-height:30px;cursor:pointer}
.ci-check input{margin:0;accent-color:var(--ci-primary)}
.ci-radios{display:flex;flex-wrap:wrap;gap:0 20px}
.ci-cfg-item{list-style:none;margin:0;padding:0;min-width:0}
.ci-form{border-radius:8px;background:var(--ci-bg-sub);padding:16px 20px}
.ci-field{display:flex;align-items:flex-start;gap:12px;margin-bottom:14px}
.ci-field-label{flex:none;width:100px;line-height:30px;color:var(--ci-label)}
.ci-req{margin-left:2px;color:var(--ci-danger)}
.ci-field-ctl{flex:1;min-width:0}
.ci-form-actions{padding-left:112px}
.ci-advanced{margin-bottom:14px}
.ci-advanced>summary{width:max-content;margin-left:112px;margin-bottom:14px;color:var(--ci-primary);cursor:pointer;user-select:none}
.ci-advanced:not([open])>summary{margin-bottom:0}
.ci-demo-card{container-type:inline-size;padding:20px}
.ci-demo-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:16px}
.ci-segmented{display:inline-flex;flex:none;gap:2px;padding:3px;border-radius:9px;background:var(--ci-bg-sub)}
.ci-segmented button{height:28px;padding:0 14px;border:0;border-radius:7px;background:none;color:var(--ci-label);font:inherit;white-space:nowrap;cursor:pointer;transition:background .2s,color .2s,box-shadow .2s}
.ci-segmented button:hover{color:var(--ci-text)}
.ci-segmented button.is-active{background:var(--ci-bg);color:var(--ci-strong);font-weight:600;box-shadow:0 1px 3px rgba(16,40,100,.12)}
.ci-showcase-video{overflow:hidden;border-radius:12px;border:1px solid var(--ci-border);background:var(--ci-bg-sub);aspect-ratio:16/9;animation:ci-demo-in .35s ease-out both}
.ci-showcase-video img{display:block;width:100%;height:100%;object-fit:cover}
.ci-demo-chrome .ci-demo-replay{margin-left:12px}
.ci-demo{display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px}
.ci-demo-list{display:flex;flex-direction:column;gap:6px}
.ci-demo-item{position:relative;overflow:hidden;display:flex;align-items:flex-start;gap:12px;width:100%;padding:12px;border:1px solid transparent;border-radius:10px;background:none;color:var(--ci-text);font:inherit;text-align:left;cursor:pointer;transition:background .2s,border-color .2s,box-shadow .2s}
.ci-demo-item:hover{background:var(--ci-hover)}
.ci-demo-item.is-active{background:var(--ci-bg);border-color:var(--ci-border);box-shadow:0 4px 14px rgba(16,40,100,.08)}
.ci-demo-item-icon{display:grid;place-items:center;width:32px;height:32px;flex:none;border-radius:8px;background:var(--ci-bg-sub);color:var(--ci-label);transition:background .2s,color .2s}
.ci-demo-item-icon svg{width:18px;height:18px}
.ci-demo-item.is-active .ci-demo-item-icon{background:var(--ci-info-bg);color:var(--ci-primary)}
.ci-demo-item-text{display:flex;flex-direction:column;gap:2px;min-width:0}
.ci-demo-item-label{font-size:13px;font-weight:600;color:var(--ci-strong)}
.ci-demo-item-desc{color:var(--ci-label)}
.ci-demo-progress{position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--ci-primary);transform-origin:left;transition:transform 50ms linear}
.ci-demo-window{display:flex;flex-direction:column;min-width:0;border:1px solid var(--ci-border);border-radius:12px;overflow:hidden;background:var(--ci-bg);box-shadow:0 12px 32px rgba(16,40,100,.08)}
.ci-demo-chrome{display:flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-bottom:1px solid var(--ci-border);background:var(--ci-bg-sub)}
.ci-demo-chrome>i{width:9px;height:9px;border-radius:50%;background:#ff5f57}
.ci-demo-chrome>i:nth-child(2){background:#febc2e}
.ci-demo-chrome>i:nth-child(3){background:#28c840}
.ci-demo-chrome-title{margin-left:10px;color:var(--ci-label);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-demo-chrome-title b{color:var(--ci-text);font-weight:600}
.ci-demo-sample{margin-left:auto;flex:none;padding:1px 8px;border-radius:999px;background:var(--ci-bg);color:var(--ci-label);border:1px solid var(--ci-border)}
.ci-demo-stage{display:flex;flex-direction:column;gap:8px;height:460px;padding:16px 18px;overflow-y:auto;scrollbar-width:thin}
.ci-demo-user{display:flex;justify-content:flex-end;animation:ci-demo-in .35s ease-out both}
.ci-demo-bubble{max-width:85%;padding:8px 14px;border-radius:14px 14px 4px 14px;background:var(--ci-primary);color:#fff;font-size:13px;line-height:20px;overflow-wrap:anywhere}
.ci-demo-caret{display:inline-block;width:2px;height:1em;margin-left:2px;vertical-align:-2px;background:currentColor;animation:ci-demo-blink 1s steps(1) infinite}
.ci-demo-thinking{display:flex;gap:4px;padding:10px 2px}
.ci-demo-thinking i{width:6px;height:6px;border-radius:50%;background:var(--ci-label);animation:ci-demo-dot 1.2s ease-in-out infinite}
.ci-demo-thinking i:nth-child(2){animation-delay:.15s}
.ci-demo-thinking i:nth-child(3){animation-delay:.3s}
.ci-demo-step{display:flex;align-items:center;gap:8px;flex:none;min-width:0;height:34px;padding:0 12px;border:1px solid var(--ci-border);border-radius:8px;background:var(--ci-bg);animation:ci-demo-in .35s ease-out both}
.ci-demo-step .ci-tag{margin:0}
.ci-demo-icon{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex:none;color:var(--ci-primary)}
.ci-demo-step.is-done .ci-demo-icon{color:var(--ci-success)}
.ci-demo-check{width:16px;height:16px}
.ci-demo-check path{stroke-dasharray:16;stroke-dashoffset:16;animation:ci-demo-draw .35s ease-out forwards}
.ci-demo-step-title{flex:none;font-weight:700;color:var(--ci-strong)}
.ci-demo-step-sub{flex:1;min-width:0;color:var(--ci-label);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.ci-demo-approval{display:flex;flex-direction:column;gap:10px;flex:none;padding:12px 14px;border:1px solid var(--ci-warning);border-radius:8px;background:var(--ci-bg);box-shadow:0 0 0 3px var(--ci-warning-bg);animation:ci-demo-in .35s ease-out both,ci-demo-glow 1.6s ease-in-out infinite}
.ci-demo-approval.is-done{gap:0;border-color:var(--ci-border);box-shadow:none;animation:none}
.ci-demo-approval-head{display:flex;align-items:center;gap:8px;min-width:0}
.ci-demo-approval-head .ci-tag{margin:0}
.ci-demo-ok{display:inline-flex;margin-left:auto;color:var(--ci-success)}
.ci-demo-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--ci-label);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-demo-params{padding:8px 12px}
.ci-demo-approval .ci-btn{cursor:default;transition:transform .12s,filter .12s}
.ci-demo-approval .ci-btn.is-pressed{transform:scale(.94);filter:brightness(.9)}
.ci-demo-view{flex:none;margin-top:4px;padding:14px;border:1px solid var(--ci-border);border-radius:10px;animation:ci-demo-in .45s ease-out both}
.ci-demo-view .ci-view>.ci-col>*{animation:ci-demo-in .5s ease-out both}
.ci-demo-view .ci-view>.ci-col>:nth-child(2){animation-delay:.15s}
.ci-demo-view .ci-view>.ci-col>:nth-child(3){animation-delay:.3s}
.ci-demo-reply{flex:none;margin:4px 0 0;font-size:13px;line-height:22px;color:var(--ci-text);animation:ci-demo-in .3s ease-out both}
.ci-demo-composer{display:flex;align-items:center;gap:10px;margin:0 14px 14px;height:44px;padding:0 6px 0 14px;border:1px solid var(--ci-border-strong);border-radius:12px;background:var(--ci-bg);font-size:13px}
.ci-demo-draft{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:clip;direction:ltr}
.ci-demo-placeholder{flex:1;color:var(--ci-weak)}
.ci-demo-send{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:50%;background:var(--ci-bg-sub);color:var(--ci-weak);transition:background .2s,color .2s}
.ci-demo-send svg{width:16px;height:16px}
.ci-demo-send.is-ready{background:var(--ci-primary);color:#fff}
.ci-demo-cta{display:flex;align-items:center;gap:10px;margin-top:16px;padding:12px 16px;border-radius:10px;background:var(--ci-bg-sub)}
.ci-demo-cta-text{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.ci-demo-cta-prompt{color:var(--ci-strong);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@container (max-width:720px){
.ci-demo{grid-template-columns:minmax(0,1fr)}
.ci-demo-list{flex-direction:row;overflow-x:auto;scrollbar-width:none}
.ci-demo-item{flex:none;width:auto;padding:8px 12px;align-items:center}
.ci-demo-item-icon{width:26px;height:26px}
.ci-demo-item-desc{display:none}
.ci-demo-stage{height:420px}
}
@keyframes ci-demo-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes ci-demo-blink{50%{opacity:0}}
@keyframes ci-demo-dot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
@keyframes ci-demo-draw{to{stroke-dashoffset:0}}
@keyframes ci-demo-glow{50%{box-shadow:0 0 0 6px var(--ci-warning-bg)}}
@media (prefers-reduced-motion:reduce){.ci-demo *{animation:none!important;transition:none!important}.ci-demo-check path{stroke-dashoffset:0}}
.ci-empty-state{display:flex;flex-direction:column;align-items:center;gap:8px;padding:28px 16px 12px;text-align:center}
.ci-empty-state .ci-hint{max-width:440px}
.ci-empty-state .ci-btns{justify-content:center;margin-top:8px}
.ci-empty-icon{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--ci-info-bg);color:var(--ci-primary)}
.ci-empty-icon svg{width:24px;height:24px}
.ci-empty-title{font-size:14px;font-weight:600;color:var(--ci-strong)}

.ci-tbar{display:flex;justify-content:flex-end;margin-bottom:10px}
.ci-table-scroll{overflow-x:auto;overflow-y:hidden}
.ci-table{width:100%;border-collapse:collapse}
.ci-table th,.ci-table td{padding:10px 12px;text-align:left;vertical-align:middle;border-bottom:1px solid var(--ci-border)}
.ci-table th{font-weight:400;color:var(--ci-label);white-space:nowrap}
.ci-table tbody tr:hover{background:var(--ci-hover)}
.ci-table-fixed{table-layout:fixed}
.ci-table-fixed th,.ci-table-fixed td{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-sort{display:inline-flex;align-items:center;gap:4px;max-width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.ci-sort:hover{color:var(--ci-text)}
.ci-sort-icon{display:inline-flex;flex-direction:column;gap:2px;flex:none}
.ci-sort-icon::before,.ci-sort-icon::after{content:"";border:4px solid transparent;opacity:.35}
.ci-sort-icon::before{border-top:0;border-bottom-color:currentColor}
.ci-sort-icon::after{border-bottom:0;border-top-color:currentColor}
.ci-sort.is-asc .ci-sort-icon::before,.ci-sort.is-desc .ci-sort-icon::after{opacity:1;color:var(--ci-primary)}
.ci-pager{display:flex;align-items:center;gap:8px;margin-top:12px;color:var(--ci-label)}
.ci-pager-btn{width:24px;height:24px;padding:0;border:1px solid var(--ci-border-strong);border-radius:4px;background:var(--ci-bg);color:var(--ci-text);font:inherit;line-height:1;cursor:pointer}
.ci-pager-btn:disabled{opacity:.4;cursor:not-allowed}
.ci-pager-num{min-width:48px;text-align:center;color:var(--ci-text)}

.ci-tabs-bar{display:flex;gap:24px;margin-bottom:16px;box-shadow:inset 0 -1px 0 var(--ci-border);overflow-x:auto;overflow-y:hidden}
.ci-tab{padding:8px 0;border:0;border-bottom:2px solid transparent;background:none;color:var(--ci-text);font:inherit;font-size:14px;white-space:nowrap;cursor:pointer}
.ci-tab:hover{color:var(--ci-primary)}
.ci-tab.is-active{color:var(--ci-primary);border-bottom-color:var(--ci-primary)}

.ci-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px 0;margin:0 -20px;overflow:hidden}
.ci-metric{min-width:0;padding:0 20px;margin-left:-1px;border-left:1px solid var(--ci-border)}
.ci-metric-label{color:var(--ci-label);line-height:20px}
.ci-metric-value{margin-top:4px;font-size:24px;line-height:32px;color:var(--ci-strong);overflow-wrap:anywhere}
.ci-metric-unit{margin-left:4px;font-size:12px;color:var(--ci-label)}

.ci-kv{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:0 24px;margin:0}
.ci-kv-item{display:flex;min-width:0;padding:6px 0}
.ci-kv dt{flex:none;width:88px;padding-right:12px;color:var(--ci-label);overflow-wrap:anywhere}
.ci-kv dd{margin:0;min-width:0;word-break:break-all}

.ci-chart{width:100%;min-height:120px;position:relative}
.ci-chart-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--ci-label)}
`
