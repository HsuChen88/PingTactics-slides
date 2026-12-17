import { useState, type ReactNode } from 'react';
import { Steps, Step, useSlidePageNumber } from '@open-slide/core';
import type { Page, SlideMeta, DesignSystem, SlideTransition } from '@open-slide/core';
import framework from './assets/framework.png';
import annotation from './assets/annotation.png';
import density from './assets/rally-density.png';
import duration from './assets/duration.png';
import quadrantLogic from './assets/quadrant-logic.png';
import failures from './assets/failure-cases.png';
import matrixCount from './assets/matrix-count.png';
import matrixProb from './assets/matrix-prob.png';
import hugoMatrix from './assets/hugo-matrix.png';
import hugoOutcomes from './assets/hugo-outcomes.png';
import matchFrame from './assets/match-frame.png';
import resultsTable from './assets/results-table.png';
import ablationTable from './assets/ablation-table.png';
import scalesTable from './assets/scales-table.png';
import vistecFramework from './assets/vistec-framework.png';

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#20292d', accent: '#087f82' },
  fonts: { display: '-apple-system, BlinkMacSystemFont, "PingFang TC", "Microsoft JhengHei", sans-serif', body: '-apple-system, BlinkMacSystemFont, "PingFang TC", "Microsoft JhengHei", sans-serif' },
  typeScale: { hero: 148, body: 36 }, radius: 0,
};
export const transition: SlideTransition = { duration: 240, enter: { easing: 'ease-out', keyframes: [{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}] }, exit: {keyframes:[{opacity:1},{opacity:1}]} };
const ink='var(--osd-text)', teal='var(--osd-accent)', muted='#626b6e', pale='#f3f4f3', line='#cdd2d1', orange=teal;
const row={display:'flex',gap:48,alignItems:'stretch'} as const;
const col={display:'flex',flexDirection:'column',gap:28} as const;
// Editorial system: 112 px margins, 8 px rhythm, ink / teal / neutrals.
// Layout names describe individual pages; all content and original figures stay intact.
const editorialStyles = `
.pt-slide[data-layout="cover"] .pt-title {font-size:112px;letter-spacing:-5px;}
.pt-slide[data-layout="cover"] .pt-sub {max-width:980px;font-size:32px;}
.pt-slide[data-layout="cover"] .pt-content {margin-top:70px;}
.pt-cover-copy {width:1000px;}
.pt-cover-thesis {font-size:66px;line-height:1.16;letter-spacing:-2.5px;font-weight:600;}
.pt-cover-meta {margin-top:36px;font-size:26px;line-height:1.5;color:#626b6e;}
.pt-cover-angle {margin-top:25px;padding-top:20px;border-top:1px solid #cdd2d1;font-size:28px;color:var(--osd-accent);}
.pt-cover-photo {position:absolute;right:112px;top:245px;width:440px;height:610px;object-fit:contain;}
.pt-slide[data-layout="flow"] .pt-content {margin-top:92px;}
.pt-flow {display:flex;align-items:flex-start;gap:28px;}
.pt-flow>div {flex:1;min-width:0;padding-top:22px;border-top:1px solid #cdd2d1;}
.pt-flow>div span {display:block;font-size:23px;color:var(--osd-accent);margin-bottom:22px;letter-spacing:1px;}
.pt-flow>div strong {display:block;font-size:42px;line-height:1.26;font-weight:600;}
.pt-flow>div p {font-size:29px;line-height:1.45;color:#626b6e;}
.pt-flow>b {font-size:46px;color:var(--osd-accent);font-weight:400;margin-top:100px;}
.pt-flow-conclusion {margin-top:62px;padding-top:22px;border-top:1px solid #cdd2d1;font-size:32px;line-height:1.45;}
.pt-bullets {margin:0;padding-left:1.15em;display:grid;gap:11px;list-style:disc;}
.pt-bullets li {padding-left:6px;}
.pt-source-grid {display:grid;grid-template-columns:1fr 1fr;gap:104px;max-width:1600px;}
.pt-source-grid>div {border-top:1px solid #cdd2d1;padding-top:26px;}
.pt-source-grid h2 {font-size:37px;line-height:1.3;margin:0 0 25px;}
.pt-source-grid .pt-bullets {font-size:29px;line-height:1.43;color:#626b6e;gap:17px;}
.pt-dataset-count {margin-top:72px;display:flex;align-items:baseline;gap:30px;}
.pt-dataset-count strong {font-size:92px;line-height:1;font-weight:600;color:var(--osd-accent);letter-spacing:-3px;}
.pt-dataset-count span {font-size:28px;color:#626b6e;}
.pt-split-list {max-width:1460px;}
.pt-split-list>div {display:grid;grid-template-columns:230px 1fr 320px;align-items:baseline;border-top:1px solid #cdd2d1;padding:23px 0;}
.pt-split-list strong {font-size:68px;line-height:1.15;font-weight:600;color:var(--osd-accent);}
.pt-split-list span {font-size:38px;line-height:1.3;}
.pt-split-list em {font-size:30px;font-style:normal;color:#626b6e;}
.pt-slide[data-layout="splitList"] .pt-figure-takeaway {font-size:27px;}
.pt-tactic-questions {list-style:none;margin:0;padding:0;max-width:1590px;display:grid;gap:36px;}
.pt-tactic-questions li {display:grid;grid-template-columns:68px 650px 1fr;gap:24px;align-items:center;min-height:94px;}
.pt-tactic-questions .pt-list-num {font-size:23px;color:var(--osd-accent);}
.pt-tactic-questions strong {font-size:32px;line-height:1.32;font-weight:600;}
.pt-tactic-questions .pt-answer {font-size:29px;line-height:1.4;color:var(--osd-accent);}
.pt-tactic-questions math {font-size:36px;color:var(--osd-accent);font-family:serif;}
.pt-slide[data-layout="tacticQuestions"] .pt-figure-takeaway {border-top:0;padding-top:0;margin-top:34px;}
.pt-slide[data-layout="modelList"] .pt-content {margin-top:48px;}
.pt-slide[data-layout="modelList"] .pt-bullets {font-size:28px;line-height:1.32;gap:8px;}
.pt-gap-list {list-style:none;counter-reset:gap;margin:0;padding:0;display:grid;gap:40px;max-width:1600px;}
.pt-gap-list li {display:grid;grid-template-columns:80px 670px 1fr;gap:28px;align-items:baseline;}
.pt-gap-list li::before {counter-increment:gap;content:counter(gap,decimal-leading-zero);font-size:24px;color:var(--osd-accent);}
.pt-gap-list strong {font-size:34px;line-height:1.3;font-weight:600;}
.pt-gap-list p {font-size:29px;line-height:1.4;color:#626b6e;margin:0;}
.pt-numbered {list-style:none;counter-reset:point;margin:0;padding:0;max-width:1510px;display:grid;gap:40px;}
.pt-numbered li {display:grid;grid-template-columns:95px 1fr;align-items:baseline;gap:28px;font-size:40px;line-height:1.35;font-weight:600;}
.pt-numbered li::before {counter-increment:point;content:counter(point,decimal-leading-zero);font-size:24px;font-weight:500;color:var(--osd-accent);}
.pt-split-band {display:grid;grid-template-columns:7fr 1fr 2fr;gap:7px;max-width:1600px;}
.pt-split-band>div {height:215px;background:#e5ebea;padding:30px 28px;}
.pt-split-band>div:first-child {background:var(--osd-accent);color:white;}
.pt-split-band strong {display:block;font-size:74px;font-weight:600;line-height:1.1;}
.pt-split-band span {display:block;font-size:23px;margin-top:22px;letter-spacing:1px;}
.pt-split-band>div:nth-child(2) {padding-left:12px;padding-right:4px;}
.pt-split-band>div:nth-child(2) strong {font-size:52px;}
.pt-split-band>div:nth-child(2) span {font-size:17px;letter-spacing:0;}
.pt-slide[data-layout="figureNote"] .pt-content {margin-top:28px;}
.pt-slide[data-layout="figureNote"] .pt-fig {height:520px!important;object-position:center center;}
.pt-slide[data-layout="figureChart"] .pt-content {margin-top:18px;}
.pt-slide[data-layout="figureChart"] .pt-fig {height:445px!important;object-position:center center;}
.pt-scale-chart {display:block;width:100%;height:180px;margin-top:10px;}
.pt-figure-takeaway {font-size:29px;line-height:1.45;margin-top:16px;padding-top:17px;border-top:1px solid #cdd2d1;}
.pt-entropy {max-width:1400px;display:grid;gap:26px;}
.pt-entropy>div {display:grid;grid-template-columns:390px 1fr 120px;align-items:center;gap:28px;font-size:29px;}
.pt-entropy b {display:block;height:26px;background:var(--osd-accent);}
.pt-entropy strong {font-weight:500;}
.pt-slide[data-layout="evidence"] .pt-content {margin-top:75px;}
.pt-evidence {display:grid;grid-template-columns:1fr 1fr;gap:120px;align-items:start;}
.pt-evidence>div {padding-top:18px;border-top:1px solid #cdd2d1;}
.pt-evidence strong {display:block;font-size:150px;color:var(--osd-accent);font-weight:500;letter-spacing:-8px;}
.pt-evidence span {font-size:31px;color:#626b6e;}
.pt-evidence h2 {font-size:42px;font-weight:600;margin:12px 0 26px;}
.pt-evidence p {font-size:31px;line-height:1.7;color:#626b6e;}
.pt-evidence .pt-bullets {font-size:31px;line-height:1.55;color:#626b6e;}

.pt-slide[data-layout="figure"] .pt-content {margin-top:32px;}
.pt-slide[data-layout="figure"] .pt-fig {height:610px!important;object-position:center center;}
.pt-slide[data-layout="split"] .pt-content {margin-top:56px;}
.pt-slide[data-layout="statement"] .pt-content {margin-top:90px;max-width:1450px;}
.pt-slide[data-layout="statement"] .pt-claim {font-size:68px;line-height:1.22;letter-spacing:-1.8px;font-weight:600;max-width:1450px;}
.pt-slide[data-layout="statement"] .pt-detail {font-size:31px;line-height:1.55;color:#626b6e;margin-top:48px;max-width:1300px;}
.pt-slide[data-layout="index"] .pt-content {margin-top:52px;}
.pt-slide[data-layout="index"] .pt-text {padding:23px 0;}
.pt-slide[data-layout="index"] .pt-text h2 {margin-bottom:6px;}
.pt-slide[data-layout="figureSplit"] .pt-content {margin-top:38px;}
.pt-slide[data-layout="figureSplit"] .pt-fig {height:550px!important;}
.pt-slide[data-layout="figureSplit"] .pt-text {padding-top:20px;}
.pt-slide[data-layout="quadrantRead"] .pt-content {margin-top:34px;}
.pt-slide[data-layout="quadrantRead"] .pt-fig {height:580px!important;object-position:left top;}
.pt-quadrant-points {list-style:none;counter-reset:quadrant;margin:0;padding:0;display:grid;gap:22px;}
.pt-quadrant-points li {display:grid;grid-template-columns:54px 1fr;gap:16px;font-size:28px;line-height:1.4;}
.pt-quadrant-points li::before {counter-increment:quadrant;content:counter(quadrant,decimal-leading-zero);font-size:21px;color:var(--osd-accent);padding-top:5px;}
.pt-quadrant-points strong {font-weight:600;}
.pt-quadrant-inference {font-size:28px;line-height:1.45;color:var(--osd-accent);margin:28px 0 0 70px;}

.pt-slide { width:100%;height:100%;box-sizing:border-box;padding:72px 112px 112px;background:var(--osd-bg);color:var(--osd-text);font-family:var(--osd-font-body);position:relative; }
.pt-slide * { box-sizing:border-box; }
.pt-kicker { font-size:22px;letter-spacing:2px;color:var(--osd-accent);margin-bottom:24px;font-weight:600; }
.pt-title { font-size:60px;line-height:1.25;letter-spacing:-1.6px;font-weight:700;margin:0; }
.pt-sub { font-size:28px;line-height:1.5;color:#626b6e;margin:16px 0 0; }
.pt-content { margin-top:48px;height:640px; }
.pt-text { min-width:0;flex:1;padding:24px 0 8px;border-top:1px solid #cdd2d1; }
.pt-label { font-size:23px;color:var(--osd-accent);margin-bottom:20px; }
.pt-text h2 { font-size:36px;font-weight:600;line-height:1.35;margin:0 0 20px; }
.pt-copy { font-size:30px;line-height:1.6;color:#626b6e; }
.pt-note { font-size:32px;line-height:1.55;padding:20px 0 0;border-top:1px solid #cdd2d1; }
.pt-fig { display:block;width:100%;object-fit:contain;object-position:left center; }
.pt-footer {position:absolute;left:112px;right:112px;bottom:40px;display:flex;gap:48px;justify-content:space-between;align-items:baseline;border-top:1px solid #cdd2d1;padding-top:16px;font-size:20px;color:#626b6e;}
.pt-footer span:first-child {max-width:1460px;line-height:1.4;}
.pt-footer span:last-child {white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--osd-text);}
.pt-button {font:inherit;font-size:27px;padding:14px 0;margin-right:32px;border:0;border-bottom:2px solid #cdd2d1;background:transparent;color:#626b6e;cursor:pointer;}
.pt-button[aria-pressed=true] {border-color:var(--osd-accent);color:var(--osd-accent);}
.pt-button:focus-visible {outline:2px solid var(--osd-accent);outline-offset:6px;}
.pt-node {min-width:210px;padding:24px 0;border-top:1px solid #cdd2d1;}
.pt-node[data-terminal=true] {border-top:2px solid var(--osd-accent);}
.pt-node-label {font-size:24px;color:#626b6e;margin-bottom:20px;}
.pt-node-action {font-size:36px;font-weight:600;}
.pt-slide[data-layout=Cover] .pt-title {font-size:136px;letter-spacing:-6px;}
.pt-slide[data-layout=Cover] .pt-sub {max-width:1040px;font-size:29px;}
.pt-slide[data-layout=Cover] .pt-content {margin-top:24px;}
.pt-slide[data-layout=Cover] .pt-content>div {height:510px!important;align-items:start!important;}
.pt-slide[data-layout=Cover] h2 {font-size:68px!important;font-weight:500;line-height:1.4!important;}
.pt-slide[data-layout=Cover] .pt-content>div>div:last-child {width:620px!important;height:460px!important;background:none!important;padding:0!important;}
.pt-slide[data-layout=Cover] img {object-position:right top;}
.pt-slide[data-layout=Question] .pt-title {max-width:1220px;font-size:78px;}
.pt-slide[data-layout=Question] .pt-content {margin-left:280px;margin-top:48px;}
.pt-slide[data-layout=Question] .pt-content>div:first-child {gap:64px!important;margin-top:0!important;}
.pt-slide[data-layout=Question] .pt-note {font-size:36px;}
.pt-slide[data-layout=Roadmap] .pt-title {max-width:560px;font-size:76px;}
.pt-slide[data-layout=Roadmap] .pt-sub {max-width:500px;}
.pt-slide[data-layout=Roadmap] .pt-content {position:absolute;left:768px;right:112px;top:112px;margin:0;}
.pt-slide[data-layout=Roadmap] .pt-content>div:first-child {display:block!important;margin-top:0!important;}
.pt-slide[data-layout=Roadmap] .pt-text {display:grid;grid-template-columns:220px 1fr;gap:8px 24px;padding:24px 0;}
.pt-slide[data-layout=Roadmap] .pt-label {grid-row:span 2;margin:8px 0;font-size:24px;}
.pt-slide[data-layout=Roadmap] .pt-text h2 {margin:0;font-size:36px;}
.pt-slide[data-layout=Roadmap] .pt-copy {font-size:28px;}
.pt-slide[data-layout=Roadmap] .pt-copy br {display:none;}
.pt-slide[data-layout=Roadmap] .pt-content>div:last-child {margin-top:32px!important;}
.pt-slide[data-layout=Annotation] .pt-content {margin-left:350px;}
.pt-slide[data-layout=Annotation] .pt-process-stage {display:block;margin:0;}
.pt-slide[data-layout=Annotation] .pt-text {display:grid;grid-template-columns:100px 420px 1fr;align-items:baseline;padding:28px 0;}
.pt-slide[data-layout=Annotation] .pt-label {font-size:44px;margin:0;}
.pt-slide[data-layout=Annotation] .pt-text h2 {margin:0;}
.pt-slide[data-layout=Baselines] .pt-content>div:first-child,
.pt-slide[data-layout=Metrics] .pt-content>div:first-child {display:block!important;}
.pt-slide[data-layout=Baselines] .pt-text {display:grid;grid-template-columns:340px 530px 1fr;gap:32px;padding:32px 0;align-items:baseline;}
.pt-slide[data-layout=Baselines] .pt-copy {font-size:28px;line-height:1.4;}
.pt-slide[data-layout=Baselines] .pt-label,.pt-slide[data-layout=Baselines] .pt-text h2 {margin:0;}
.pt-slide[data-layout=Metrics] .pt-text {display:grid;grid-template-columns:420px 1fr;gap:32px;padding:32px 0;align-items:baseline;}
.pt-slide[data-layout=Metrics] .pt-text h2 {font-size:46px;margin:0;}
.pt-slide[data-layout=Metrics] .pt-copy {display:flex;justify-content:space-between;gap:40px;}
.pt-slide[data-layout=Metrics] .pt-copy br {display:none;}
.pt-slide[data-layout=Metrics] .pt-copy strong {font-weight:500;}
.pt-slide[data-layout=ViSTecConcept] .pt-content>div,
.pt-slide[data-layout=Results] .pt-content>div,
.pt-slide[data-layout=UncertaintyCritique] .pt-content>div {gap:80px!important;}
.pt-slide[data-layout=Results] .pt-content>div>div:first-child,
.pt-slide[data-layout=UncertaintyCritique] .pt-content>div>div:first-child {flex:1.7!important;}
.pt-slide[data-layout=Results] .pt-text:first-child strong {display:block;font-size:80px;font-weight:500;margin-top:24px;}
.pt-slide[data-layout=Results] .pt-text,.pt-slide[data-layout=UncertaintyCritique] .pt-text {flex:none!important;}
.pt-slide[data-layout=Results] .pt-copy,.pt-slide[data-layout=UncertaintyCritique] .pt-copy {font-size:29px;}
.pt-slide[data-layout=Results] .pt-note,.pt-slide[data-layout=UncertaintyCritique] .pt-note {font-size:30px;}
.pt-slide[data-layout=Overview] .pt-content {margin-top:56px;}
.pt-slide[data-layout=Overview] .pt-fig {height:620px!important;}
.pt-slide[data-layout=Taxonomy] .pt-content>div {gap:80px!important;}
.pt-slide[data-layout=Taxonomy] .pt-copy {line-height:2.2;}
.pt-slide[data-layout=Taxonomy] .pt-text h2 {font-size:42px;}
.pt-slide[data-layout=Matrix] .pt-content>div>div:last-child {padding-left:32px;}
.pt-slide[data-layout=Entropy] .pt-content>div:first-child {width:1200px;margin-left:240px;}
.pt-slide[data-layout=PositionCritique] .pt-content {display:grid;grid-template-columns:1fr 1.2fr;gap:48px 96px;}
.pt-slide[data-layout=PositionCritique] .pt-content>div {display:block!important;margin-top:0!important;}
.pt-slide[data-layout=PositionCritique] .pt-content>div:last-child {grid-column:1 / -1;}
.pt-slide[data-layout=PositionCritique] .pt-text {padding:24px 0;}
.pt-slide[data-layout=PositionCritique] .pt-label {margin-bottom:12px;}
.pt-slide[data-layout=PositionCritique] .pt-text h2 {margin-bottom:12px;}
.pt-slide[data-layout=ContextCritique] .pt-content>div:first-child>div:nth-last-child(2) {border:0!important;border-bottom:2px solid var(--osd-accent)!important;padding:0 0 24px!important;}
.pt-slide[data-layout=P2Overlap] .pt-content>div:first-child {gap:80px!important;}
.pt-slide[data-layout=P2Overlap] .pt-content>div:first-child>.pt-text:first-child {flex:1.2;}
.pt-slide[data-layout=P2Scale] .pt-content {margin-left:160px;}
.pt-slide[data-layout=P2Dimensions] .pt-content {margin-top:32px;}
.pt-slide[data-layout=Limits] .pt-title {max-width:920px;font-size:72px;}
.pt-slide[data-layout=Limits] .pt-content {position:absolute;left:1120px;right:112px;top:112px;margin:0;}
.pt-slide[data-layout=Limits] .pt-content>div:first-child {display:block!important;}
.pt-slide[data-layout=Limits] .pt-text {padding:24px 0;}
.pt-slide[data-layout=Limits] .pt-label {margin:0 0 8px;}
.pt-slide[data-layout=Limits] .pt-text h2 {margin-bottom:8px;}
.pt-slide[data-layout=Limits] .pt-content>div:last-child {position:absolute;right:960px;top:420px;width:736px;margin:0!important;}
.pt-slide[data-layout=Limits] .pt-note {font-size:42px;line-height:1.6;}
.pt-slide[data-layout=Repro] .pt-content {margin-left:300px;counter-reset:item;}
.pt-slide[data-layout=Repro] .pt-content>div {display:block!important;margin:0!important;}
.pt-slide[data-layout=Repro] .pt-text {display:grid;grid-template-columns:80px 360px 1fr;gap:24px;align-items:baseline;padding:28px 0;}
.pt-slide[data-layout=Repro] .pt-text:before {counter-increment:item;content:'0' counter(item);font-size:40px;color:var(--osd-accent);}
.pt-slide[data-layout=Repro] .pt-text h2 {margin:0;}
.pt-slide[data-layout=Takeaways] .pt-content {margin-left:280px;}
.pt-slide[data-layout=Takeaways] .pt-note {padding-top:24px;font-size:32px;}
.pt-slide[data-layout=Takeaways] .pt-note strong {font-weight:500;font-size:44px!important;}
.pt-slide[data-layout=Reading] .pt-content>div>.pt-text {max-width:1360px;}
.pt-slide[data-layout=Reading] .pt-content>div>div:nth-child(2) {display:block!important;}
.pt-slide[data-layout=Reading] .pt-content>div>div:nth-child(2) .pt-text {display:grid;grid-template-columns:800px 1fr;gap:48px;padding:20px 0;}
.pt-slide[data-layout=Reading] .pt-copy br {display:none;}
.pt-slide[data-layout=Reading] .pt-copy a {display:inline-block;margin-left:24px;}
.pt-slide[data-layout=Reading] .pt-text h2 {margin:0;}

.pt-slide[data-layout=Cover] .pt-content>div>div:last-child {position:absolute;right:112px;top:288px;width:500px!important;height:600px!important;}
.pt-slide[data-layout=Overview] header {width:520px;}
.pt-slide[data-layout=Overview] .pt-title {font-size:72px;line-height:1.4;}
.pt-slide[data-layout=Overview] .pt-content {position:absolute;left:760px;right:112px;top:184px;margin:0;height:720px;}
.pt-slide[data-layout=Overview] .pt-fig {height:720px!important;}
.pt-slide[data-layout=Failure] header {width:560px;}
.pt-slide[data-layout=Failure] .pt-title {font-size:72px;line-height:1.4;}
.pt-slide[data-layout=Failure] .pt-content {position:absolute;left:760px;right:112px;top:168px;margin:0;height:720px;}
.pt-slide[data-layout=Failure] .pt-fig {height:560px!important;}
.pt-slide[data-layout=Failure] .pt-content>div>div {flex-wrap:wrap;}
.pt-slide[data-layout=Matrix] .pt-fig,.pt-slide[data-layout=Patterns] .pt-fig,.pt-slide[data-layout=Hugo] .pt-fig {height:620px!important;}
.pt-slide[data-layout=Chain] .pt-content>div:first-child {margin-top:64px!important;gap:48px!important;}
.pt-slide[data-layout=Chain] .pt-content>div:nth-child(2) {margin-left:280px;margin-top:72px!important;}
.pt-slide[data-layout=P2Verdict] .pt-content>div:first-child {gap:144px!important;margin-left:240px;}
.pt-slide[data-layout=P2Verdict] .pt-text h2 {font-size:44px;}
.pt-slide[data-layout=P2Verdict] .pt-copy {line-height:1.9;}
.pt-slide[data-layout=P2Verdict] .pt-content>div:last-child {margin-top:64px!important;max-width:1456px;}

.pt-slide[data-layout=WhyDataset] .pt-content {margin-top:64px;}
.pt-slide[data-layout=WhyDataset] .pt-text h2 {font-size:44px;}
.pt-slide[data-layout=WhyDataset] .pt-copy {font-size:29px;line-height:1.7;}
.pt-slide[data-layout=WhyDataset] .pt-node {min-width:145px;}
.pt-slide[data-layout=WhyDataset] .pt-node-action {font-size:30px;}
.pt-slide[data-layout=WhyDataset] .pt-note {max-width:700px;}
.pt-slide[data-layout=NameCritique] .pt-content>div:first-child {gap:110px!important;}
.pt-slide[data-layout=DetailCritique] .pt-content {margin-top:24px;}
.pt-slide[data-layout=DetailCritique] .pt-content>div:not(:last-child) {padding-top:5px!important;padding-bottom:5px!important;}
.pt-slide[data-layout=DetailCritique] .pt-note {font-size:29px;padding-top:10px;}

.pt-manual {position:absolute;right:112px;top:72px;font-size:22px;color:var(--osd-accent);border-bottom:1px solid var(--osd-accent);padding-bottom:8px;}
.pt-slide[data-layout=Contributions] .pt-text {padding:18px 0;}
.pt-slide[data-layout=TacticsSource] .pt-text {padding:18px 0;}
.pt-slide[data-layout=Fig6Decode] .pt-content {margin-top:24px;}
.pt-slide[data-layout=Fig6Decode] .pt-note {font-size:28px;padding-top:10px;}
`;
function Footer({source}:{source:string}) {
  const {current,total}=useSlidePageNumber();
  return <footer className="pt-footer"><span style={{marginLeft:"auto",textAlign:"right"}}>{source}</span><span>{String(current).padStart(2,'0')} / {total}</span></footer>;
}
function Frame({section,title,sub,source,children,layout,manual=false}:{section:string;title:ReactNode;sub?:string;source:string;children:ReactNode;layout:string;manual?:boolean}) {
  return <section className="pt-slide" data-layout={layout}><style>{editorialStyles}</style><header>{manual&&<span className="pt-manual">MANUAL LABELS</span>}<div className="pt-kicker">{section}</div><h1 className="pt-title">{title}</h1>{sub&&<p className="pt-sub">{sub}</p>}</header><div className="pt-content">{children}</div><Footer source={source}/></section>;
}
function TextBlock({label,title,children,width}:{label?:string;title:string;children?:ReactNode;width?:number}) {
  return <div className="pt-text" style={width?{flex:'none',width}:undefined}>{label&&<div className="pt-label">{label}</div>}<h2>{title}</h2><div className="pt-copy">{children}</div></div>;
}
function Fig({src,alt,h=470}:{src:string;alt:string;h?:number}) {return <img className="pt-fig" src={src} alt={alt} style={{height:h}}/>}
function ScaleGainChart() {
  const xs=[170,490,810,1130,1450];
  const y=(gain:number)=>142-gain/3.2*90;
  const series=[
    {name:'Top-1 ACC',gains:[0,1.23,3.14,2.71,2.01],color:teal,dash:undefined},
    {name:'Top-5 mAP',gains:[0,0.82,2.61,2.39,2.09],color:ink,dash:undefined},
    {name:'Top-5 ACC',gains:[0,0.82,1.25,1.12,0.92],color:'#687174',dash:'9 6'},
    {name:'Top-1 mAP',gains:[0,0.46,0.79,0.65,0.50],color:'#a1aaac',dash:'3 7'},
  ];
  return <svg className="pt-scale-chart" viewBox="0 0 1696 180" role="img" aria-label="Changes from one temporal scale, in percentage points: all four metrics peak at three scales"><title>Gain over one temporal scale, redrawn from Table 6</title><text x="0" y="25" fill={muted} fontSize="22">GAIN VS 1 SCALE · percentage points</text>{series.map((s,i)=><g key={s.name} transform={`translate(${600+i*265},18)`}><line x1="0" y1="0" x2="33" y2="0" stroke={s.color} strokeWidth="4" strokeDasharray={s.dash}/><text x="44" y="7" fill={muted} fontSize="20">{s.name}</text></g>)}<line x1="170" y1="142" x2="1450" y2="142" stroke={line} strokeWidth="2"/><line x1="810" y1="44" x2="810" y2="142" stroke={line} strokeWidth="2" strokeDasharray="5 6"/>{series.map(s=><g key={s.name}><polyline points={s.gains.map((gain,i)=>`${xs[i]},${y(gain)}`).join(' ')} fill="none" stroke={s.color} strokeWidth="4" strokeDasharray={s.dash} strokeLinejoin="round"/><circle cx="810" cy={y(s.gains[2])} r="5" fill={s.color}/></g>)}{xs.map((x,i)=><text key={i} x={x} y="174" textAnchor="middle" fill={muted} fontSize="20">{i+1} scale{i===0?'':'s'}</text>)}</svg>;
}
const S01: Page = () => <Frame layout="cover" section="PAPER SEMINAR · DATASET DESIGN" title="PingTactics" sub="A Multimodal Dataset for Table Tennis Action Recognition and Tactical Analysis" source="Gong et al., ACM TOMM 22(4), Article 93, 2026"><div className="pt-cover-copy"><div className="pt-cover-thesis">From isolated strokes<br/>to rally-level evidence</div><div className="pt-cover-meta">Lejun Gong · Ziyi Wei · Li Tian<br/>Jie Deng · Guozi Sun<br/>ACM Transactions on Multimedia Computing, Communications, and Applications · 2026</div><div className="pt-cover-angle">What this paper teaches us about building our own dataset</div></div><img className="pt-cover-photo" src={matchFrame} alt="Table-tennis match frame from the paper"/></Frame>;
const S02: Page = () => <Frame layout="flow" section="INTRODUCTION" title="The question behind the dataset" sub="Why can the same stroke carry different tactical meaning?" source="Gong et al., 2026, §1"><div className="pt-flow"><div><span>CONTEXT</span><strong>Previous stroke</strong><p>What did the opponent send?</p></div><b>→</b><div><span>ACTION</span><strong>Current stroke</strong><p>What did the player do?</p></div><b>→</b><div><span>CONSEQUENCE</span><strong>Reply and outcome</strong><p>How did the point end?</p></div></div><div className="pt-flow-conclusion">A label describes an action. A linked rally lets us ask about interaction.</div></Frame>;
const S03: Page = () => <Frame layout="figureSplit" section="INTRODUCTION" title="Earlier work used the previous stroke as context" sub="ViSTec combines visual evidence and stroke transitions." source="He et al., 2024, Fig. 1"><div style={{display:"grid",gridTemplateColumns:"1.35fr .85fr",gap:76,alignItems:"start"}}><Fig src={vistecFramework} alt="Earlier work used the previous stroke as context" h={550}/><TextBlock label="READ THE FIGURE" title="What it shows">A graph of stroke transitions helps classify a visually ambiguous stroke.</TextBlock></div></Frame>;
const S04: Page = () => <Frame layout="gaps" section="INTRODUCTION" title="Three gaps shape the study" sub="Each gap motivates a part of the paper's design." source="Gong et al., 2026, §1–2"><ol className="pt-gap-list"><li><strong>Fast strokes are hard to recognize</strong><p>Benchmark models, including MS-TANet.</p></li><li><strong>Single strokes miss tactical context</strong><p>Analyze linked stroke pairs and outcomes.</p></li><li><strong>Existing data lack rally-level context</strong><p>Build PingTactics with temporal links and scores.</p></li></ol></Frame>;
const S05: Page = () => <Frame layout="index" section="INTRODUCTION" title="One dataset, two demonstrated uses" sub="The dataset is central; recognition and tactical analysis show what it supports." source="Gong et al., 2026, §1"><ol className="pt-numbered"><li>PingTactics: linked strokes and point outcomes</li><li>Action recognition: baselines and MS-TANet</li><li>Tactical analysis: quadrant-based stroke pairs</li></ol></Frame>;
const S06: Page = () => <Frame layout="figure" section="INTRODUCTION" title="Store each stroke within its rally" sub="Fig. 1 connects dataset creation to recognition and tactical analysis." source="Gong et al., 2026, Fig. 1"><Fig src={framework} alt="PingTactics framework, original Fig. 1" h={610}/></Frame>;
const S08: Page = () => <Frame layout="sourceList" section="STUDY DESIGN" title="Where the match videos came from" sub="Official broadcasts and selected rallies from 2023–2025." source="Gong et al., 2026, Table 1; §§3.1, 3.3"><div className="pt-source-grid"><div><h2>Events and players</h2><ul className="pt-bullets"><li>ITTF, WTT, and Olympic events</li><li>Harimoto, Calderano, Lebrun, Moregard, and Franziska</li><li>Fan Zhendong and Lin Shidong</li></ul></div><div><h2>Video requirements</h2><ul className="pt-bullets"><li>Official single-camera broadcast view</li><li>Native resolution ≥1080p; frame rate ≥25 fps</li><li>Continuous rally; no mid-rally cuts or severe occlusion</li></ul></div></div><div className="pt-dataset-count"><strong>3,169</strong><span>annotated action segments</span></div></Frame>;
const S09: Page = () => <Frame layout="figureSplit" section="STUDY DESIGN" title="Annotate the rally, not only the stroke" sub="The original annotation hierarchy." source="Gong et al., 2026, Fig. 2"><div style={{display:"grid",gridTemplateColumns:"1.35fr .85fr",gap:76,alignItems:"start"}}><Fig src={annotation} alt="Original Fig. 2: annotation hierarchy" h={550}/><TextBlock label="REUSABLE RECORD" title="Match → rally → stroke"><ul className="pt-bullets"><li>Action and timestamp</li><li>Position and opponent action</li><li>Previous/next links and point outcome</li></ul></TextBlock></div></Frame>;
const S11: Page = () => <Frame layout="index" section="STUDY DESIGN" title="How the labels were produced" sub="A semi-automatic workflow with expert revision." source="Gong et al., 2026, §3.2"><ol className="pt-numbered"><li>Segment continuous rallies</li><li>Generate provisional boundaries and labels</li><li>Revise in CVAT and validate temporal links</li></ol></Frame>;
const S12: Page = () => <Frame layout="splitList" section="STUDY DESIGN" title="Split by match to reduce leakage" sub="Target proportions by match count; clip counts at right are estimates." source="Gong et al., 2026, §5; §3.3 total"><div className="pt-split-list"><div><strong>70%</strong><span>Training matches</span><em>≈2,218 clips*</em></div><div><strong>10%</strong><span>Validation matches</span><em>≈317 clips*</em></div><div><strong>20%</strong><span>Test matches</span><em>≈634 clips*</em></div></div><div className="pt-figure-takeaway">* 3,169 × target ratio. Actual clip counts may differ because the split is by match.</div></Frame>;
const DatasetTest: Page = () => <Frame layout="split" section="STUDY DESIGN · EVALUATION" title="How can we test the quality of a dataset?" sub="Decide what evidence is needed before reading benchmark scores." source="Gong et al., 2026, §§3–5; Bian et al., 2024, §3; discussion synthesis"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="DATA EVIDENCE" title="Can we trust and reuse the labels?"><ul className="pt-bullets"><li>Coverage across players and matches</li><li>Clear annotation rules and agreement</li><li>Provenance, splits, and accessible metadata</li></ul></TextBlock><TextBlock label="RESEARCH EVIDENCE" title="Does the dataset enable its claim?"><ul className="pt-bullets"><li>Strong and relevant task baselines</li><li>Uncertainty and unseen-match evaluation</li><li>A distinctive downstream analysis</li></ul></TextBlock></div></Frame>;
const S13: Page = () => <Frame layout="figure" section="RESULTS · DATA" title="Most rallies contain roughly 2–7 strokes" sub="Rally-length distribution, original Fig. 3." source="Gong et al., 2026, Fig. 3"><Fig src={density} alt="Original Fig. 3: strokes per rally" h={610}/></Frame>;
const S14: Page = () => <Frame layout="figure" section="RESULTS · DATA" title="Non-serve strokes are usually brief" sub="Stroke duration by class, original Fig. 5." source="Gong et al., 2026, Fig. 5"><Fig src={duration} alt="Original Fig. 5: stroke duration by class" h={610}/></Frame>;
const S16: Page = () => <Frame layout="modelList" section="STUDY DESIGN" title="Which models test stroke recognition?" sub="Seven baselines and the authors' MS-TANet." source="Gong et al., 2026, §4.1; Table 3"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="BASELINES" title="Seven comparison models"><ul className="pt-bullets"><li>TSN</li><li>TSM</li><li>TANet</li><li>SlowFast</li><li>MoViNet</li><li>ViViT</li><li>VideoMAE V2</li></ul></TextBlock><TextBlock label="PROPOSED MODEL" title="MS-TANet"><ul className="pt-bullets"><li>Built on TSM</li><li>Adds multi-scale temporal window sampling</li><li>Adds adaptive attention to weight key frames</li></ul></TextBlock></div></Frame>;
const S17: Page = () => <Frame layout="index" section="STUDY DESIGN" title="Define “best” before ranking models" sub="Different metrics answer different questions." source="Gong et al., 2026, §5.1"><ol className="pt-numbered"><li>Top-1 accuracy: one predicted label</li><li>Top-5 accuracy: is truth among five labels?</li><li>mAP: ranking across action classes</li></ol></Frame>;
const S18: Page = () => <Frame layout="figure" section="RESULTS · RECOGNITION" title="The best model depends on the metric" sub="VideoMAE V2 leads Top-1 ACC; MS-TANet leads Top-5 mAP." source="Gong et al., 2026, Table 4"><Fig src={resultsTable} alt="Original Table 4: model benchmark results" h={610}/></Frame>;
const S20: Page = () => <Frame layout="figureNote" section="RESULTS · RECOGNITION" title="The full model improves on TSM by 3.14 pp" sub="Top-1 ACC: 73.79% → 76.93%, original Table 5." source="Gong et al., 2026, Table 5"><Fig src={ablationTable} alt="Original Table 5: MS-TANet ablation" h={520}/><div className="pt-figure-takeaway">Compare the baseline and full-model rows; intermediate rows do not establish additive gains.</div></Frame>;
const S22: Page = () => <Frame layout="figureChart" section="RESULTS · RECOGNITION" title="Three temporal scales performed best here" sub="Four or five scales did not improve the reported scores." source="Gong et al., 2026, Table 6; gain chart redrawn"><Fig src={scalesTable} alt="Original Table 6: number of temporal scales" h={445}/><ScaleGainChart/></Frame>;
const S24: Page = () => <Frame layout="figureNote" section="RESULTS · RECOGNITION" title="Blur, occlusion, and similar strokes cause errors" sub="Three examples from the original Table 7." source="Gong et al., 2026, Table 7"><Fig src={failures} alt="Original Table 7: three recognition failures" h={520}/><div className="pt-figure-takeaway">Use these examples to form new tests; they do not quantify the full error distribution.</div></Frame>;
const WhyTactics: Page = () => <Frame layout="flow" section="STUDY DESIGN · TACTICS" title="Why analyze tactics after recognizing strokes?" sub="The data are intended to support questions about player interaction." source="Gong et al., 2026, §§1, 4.2, 5.5"><div className="pt-flow"><div><span>RECOGNIZE</span><strong>What happened?</strong><p>Name each stroke.</p></div><b>→</b><div><span>LINK</span><strong>What followed?</strong><p>Trace the opponent’s reply.</p></div><b>→</b><div><span>INTERPRET</span><strong>How did it end?</strong><p>Find patterns worth replaying.</p></div></div><div className="pt-flow-conclusion">Coaching recommendations require additional outcome-based validation.</div></Frame>;
const S26: Page = () => <Frame layout="split" section="STUDY DESIGN · TACTICS" title="Tactical results use curated labels" sub="Keep the recognition and analysis pipelines distinct." source="Gong et al., 2026, §§3.2, 4.2"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="REPORTED PATH" title="Expert-revised labels">Annotations → pair counts → tactical matrices</TextBlock><TextBlock label="NOT YET TESTED" title="Model-predicted labels">Video → automatic strokes → tactical matrices</TextBlock></div><div className="pt-figure-takeaway">The paper does not measure how recognition errors change the tactical results.</div></Frame>;
const WhyStats: Page = () => <Frame layout="tacticQuestions" section="STUDY DESIGN · TACTICS" title="How do the authors describe tactics?" sub="Each question leads to one reported measure." source="Gong et al., 2026, §4.2, Eqs. 1–4; our interpretation"><ol className="pt-tactic-questions"><li><span className="pt-list-num">01</span><strong>How often does one stroke follow another?</strong><div className="pt-answer"><span>Pair probability</span><math display="block" aria-label="p i j equals M i j divided by the sum of all M a b"><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><msub><mi>M</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mrow><munder><mo>∑</mo><mrow><mi>i</mi><mo>,</mo><mi>j</mi></mrow></munder><msub><mi>M</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></mfrac></math></div></li><li><span className="pt-list-num">02</span><strong>How varied are the stroke pairs?</strong><div className="pt-answer"><span>Shannon entropy</span><math display="block" aria-label="H equals negative sum of p i j times log p i j"><mi>H</mi><mo>=</mo><mo>−</mo><munder><mo>∑</mo><mrow><mi>i</mi><mo>,</mo><mi>j</mi></mrow></munder><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>log</mo><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></math></div></li><li><span className="pt-list-num">03</span><strong>How do scoring contexts differ?</strong><div className="pt-answer">Four quadrants group pairs by sequence and outcome.</div></li></ol><div className="pt-figure-takeaway">These describe patterns; they do not estimate the payoff of a tactic.</div></Frame>;
const S27: Page = () => <Frame layout="quadrantRead" section="RESULTS · TACTICS" title="Fig. 6 does not explain the reported matrices" sub="Q2 is populated, while Fig. 7 groups pairs by initiator and rally state." source="Gong et al., 2026, Figs. 6–8; §5.5.1"><div style={{display:"grid",gridTemplateColumns:"910px 1fr",gap:62,alignItems:"start"}}><Fig src={quadrantLogic} alt="Original Fig. 6: quadrant assignment flowchart" h={580}/><div><ol className="pt-quadrant-points"><li><span><strong>Fig. 6 Q2:</strong> no point outcome and no next stroke; rare in complete rallies.</span></li><li><span><strong>Reported Q2:</strong> a populated matrix, entropy 2.86, and a leading pair at 0.206.</span></li><li><span><strong>Fig. 7 axes:</strong> left/right = who starts; top/bottom = rally continues/point ends.</span></li></ol><p className="pt-quadrant-inference">Likely reading: Fig. 6 does not fully describe how the matrices were built.</p></div></div></Frame>;
const S28: Page = () => <Frame layout="split" section="RESULTS · TACTICS" title="Define the result for one player" sub="First choose whose performance we are analyzing." source="Gong et al., 2026, Fig. 7; §5.5.2"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="POINT WON" title="The focal player scores">The rally ends with a point for the player we are studying.</TextBlock><TextBlock label="POINT LOST" title="The opponent scores">The rally ends with a point for that player's opponent.</TextBlock></div><div className="pt-figure-takeaway">If the rally continues, neither player has scored that point yet.</div></Frame>;
const S29: Page = () => <Frame layout="figure" section="RESULTS · TACTICS" title="Count directed pairs, not tactical success" sub="Serve → Drop Shot and Drop Shot → Serve are different cells." source="Gong et al., 2026, Fig. 7; Eq. 1"><Fig src={matrixCount} alt="Original Fig. 7: directed stroke-pair counts" h={610}/></Frame>;
const S31: Page = () => <Frame layout="figure" section="RESULTS · TACTICS" title="Common stroke pairs differ across quadrants" sub="High normalized frequency does not mean high win probability." source="Gong et al., 2026, Fig. 8"><Fig src={matrixProb} alt="Original Fig. 8: normalized stroke-pair frequencies" h={610}/></Frame>;
const S33: Page = () => <Frame layout="flow" section="RESULTS · TACTICS" title="Entropy describes variety, not quality" sub="Read the groups by the matrix axes; values come from §5.4." source="Gong et al., 2026, Fig. 7; §5.4, Eq. 4; bars redrawn"><div className="pt-entropy"><div><span>Q1 (rally continues)</span><b style={{width:"74.5%"}}/><strong>2.98</strong></div><div><span>Q2 (rally continues)</span><b style={{width:"71.5%"}}/><strong>2.86</strong></div><div><span>Q3 (point ends)</span><b style={{width:"79.5%"}}/><strong>3.18</strong></div><div><span>Q4 (point ends)</span><b style={{width:"79.75%"}}/><strong>3.19</strong></div></div><div className="pt-flow-conclusion">Higher entropy means a more dispersed pattern of pairs; it does not prove better play.</div></Frame>;
const S34: Page = () => <Frame layout="figure" section="RESULTS · CASE STUDY" title="Calderano’s prominent pairs are replay candidates" sub="Serve → Drop Shot and Drive → Drive, original Fig. 9." source="Gong et al., 2026, Fig. 9"><Fig src={hugoMatrix} alt="Original Fig. 9: Calderano pair matrix" h={610}/></Frame>;
const S35: Page = () => <Frame layout="figure" section="RESULTS · CASE STUDY" title="Terminal strokes flag moments worth revisiting" sub="These shares are not action-specific success rates." source="Gong et al., 2026, Fig. 10"><Fig src={hugoOutcomes} alt="Original Fig. 10: terminal-stroke distribution" h={610}/></Frame>;
const S37: Page = () => <Frame layout="index" section="DISCUSSION · AUTHORS" title="What the paper claims to contribute" sub="Condensed from the authors’ discussion and conclusion." source="Gong et al., 2026, §6"><ol className="pt-numbered"><li>Relational annotations support new questions</li><li>Recognition benchmarks validate one task</li><li>Tactical matrices reveal descriptive patterns</li></ol></Frame>;
const S38: Page = () => <Frame layout="split" section="DISCUSSION · OUR ASSESSMENT" title="A labeled feature needs an evaluated use" sub="The paper emphasizes positional dynamics." source="Gong et al., 2026, Abstract; §§3–5"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="What exists">Position at contact is mentioned in the annotations.</TextBlock><TextBlock label="02" title="What is missing">Zone boundaries and a position-conditioned recognition or tactical analysis.</TextBlock></div></Frame>;
const S39: Page = () => <Frame layout="split" section="DISCUSSION · OUR ASSESSMENT" title="The two uses are evaluated separately" sub="The paper does not validate an end-to-end tactical analysis system." source="Gong et al., 2026, §§3–5"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="RECOGNITION" title="Classify curated clips">MS-TANet and baselines predict stroke labels on annotated segments.</TextBlock><TextBlock label="TACTICAL ANALYSIS" title="Count curated labels">Quadrant matrices use the dataset's labels, not model predictions.</TextBlock></div><div className="pt-figure-takeaway">Next test: detect strokes in full video, then measure how prediction errors change the tactical result.</div></Frame>;
const S40: Page = () => <Frame layout="evidence" section="DISCUSSION · OUR ASSESSMENT" title="Small model gaps need uncertainty estimates" sub="Top-1 ACC: MS-TANet 76.93%, MoViNet 76.17%." source="Gong et al., 2026, Table 4"><div className="pt-evidence"><div><strong>0.76 pp</strong><span>reported difference</span></div><div><h2>What would strengthen the claim?</h2><ul className="pt-bullets"><li>Multiple seeds</li><li>Paired predictions</li><li>Match-level confidence intervals</li></ul></div></div></Frame>;
const S41: Page = () => <Frame layout="flow" section="DISCUSSION · OUR ASSESSMENT" title="Two strokes do not capture an entire tactic" sub="The matrix stores adjacent pairs, but not earlier attack–defense history." source="Gong et al., 2026, §4.2"><div className="pt-flow"><div><span>EARLIER</span><strong>Serve</strong><p>Setup can matter.</p></div><b>→</b><div><span>COUNTED PAIR</span><strong>Drop Shot</strong><p>Same matrix cell...</p></div><b>→</b><div><span>COUNTED PAIR</span><strong>Drive</strong><p>...different tactical setup.</p></div></div><div className="pt-flow-conclusion">Placement, spin, position, and score pressure are also outside the pair matrix.</div></Frame>;
const S42: Page = () => <Frame layout="split" section="DISCUSSION · OUR ASSESSMENT" title="Descriptive patterns are not tactical value" sub="Separate frequency from effectiveness." source="Gong et al., 2026, §§4–5"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="PAPER REPORTS" title="How often?">Counts, normalized pair frequencies, and entropy.</TextBlock><TextBlock label="NEXT TEST" title="How useful?">P(point won | transition), sample count, confidence interval, held-out prediction, and expert review.</TextBlock></div></Frame>;
const S43: Page = () => <Frame layout="split" section="DISCUSSION · RELATED METHODS" title="How other studies evaluate tactical value" sub="Keep this in the main argument." source="Wu et al., 1988; Pfeiffer et al., 2010; Tac-Simur, 2020; ShuttleNet, 2022"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Outcome-oriented">Three-stage table-tennis analysis uses scoring and usage rates; simulation estimates the effect on match win rate.</TextBlock><TextBlock label="02" title="Prediction-oriented">Held-out next-stroke or rally-outcome prediction and expert assessment test practical value.</TextBlock></div></Frame>;
const S44: Page = () => <Frame layout="split" section="DISCUSSION · DATASET COMPARISON" title="Borrow from both PingTactics and P²ANet" sub="The stronger choice depends on the research task." source="Bian et al., 2024; Gong et al., 2026"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="P²ANet">Large, detailed action detection with quantified annotation quality.</TextBlock><TextBlock label="02" title="PingTactics">Explicit rally links and point outcomes for sequence-oriented analysis.</TextBlock></div></Frame>;
const S45: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="A publishable dataset begins with a precise claim" sub="Define the contribution before collecting more video." source="Derived from Gong et al., 2026; Bian et al., 2024"><ol className="pt-numbered"><li>What task is newly possible?</li><li>What annotation is uniquely needed?</li><li>Which previous dataset is the real baseline?</li></ol></Frame>;
const S46: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Design the data so others can rebuild each example" sub="Turn the annotation workflow into a reproducible protocol." source="Derived from Gong et al., 2026, §3"><ol className="pt-numbered"><li>Release field definitions and zone boundaries</li><li>Track match / rally / stroke IDs and provenance</li><li>Measure inter-annotator agreement and corrections</li></ol></Frame>;
const S47: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Make evaluation match the promised use" sub="A benchmark is more than one accuracy table." source="Derived from Gong et al., 2026, §5"><ol className="pt-numbered"><li>Split by match; test unseen players if claimed</li><li>Report seeds, confidence intervals, and class-wise errors</li><li>Test the end-to-end result from predicted labels</li></ol></Frame>;
const S48: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Show what the new dataset enables" sub="A paper needs evidence beyond dataset size." source="Derived from Gong et al., 2026; related tactical studies"><ol className="pt-numbered"><li>Reproduce baseline tasks and strong comparators</li><li>Demonstrate one distinctive downstream analysis</li><li>Validate tactical utility against outcomes or experts</li></ol></Frame>;
const S49: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Write claims at the level the evidence supports" sub="Separate observations, hypotheses, and validated effects." source="Derived from Gong et al., 2026, §§5–6"><ol className="pt-numbered"><li>State what is annotated and what models use</li><li>Define denominators, labels, and evaluation protocols</li><li>Discuss population scope, leakage, and failure cases</li></ol></Frame>;
const S50: Page = () => <Frame layout="flow" section="CONCLUSION" title="The lesson for our own dataset paper" sub="A useful schema opens a question; evidence makes the claim convincing." source="Gong et al., 2026; discussion synthesis"><div className="pt-flow"><div><span>01</span><strong>Annotation</strong><p>Define and validate fields.</p></div><b>→</b><div><span>02</span><strong>Benchmark</strong><p>Test the intended task.</p></div><b>→</b><div><span>03</span><strong>Downstream use</strong><p>Show what is newly possible.</p></div></div><div className="pt-flow-conclusion">Document the protocol so every result can be reproduced.</div></Frame>;
const S51: Page = () => <Frame layout="split" section="REFERENCES" title="Papers to read next" sub="Start from the source before reusing a claim." source="Gong et al., 2026; Bian et al., 2024; He et al., 2024"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Core paper">Gong et al., PingTactics, ACM TOMM 2026. DOI: 10.1145/3788868</TextBlock><TextBlock label="02" title="Related work">Bian et al., P²ANet, 2024; He et al., ViSTec, 2024; Tac-Simur, 2020.</TextBlock></div></Frame>;

const S53: Page = () => <Frame layout="split" section="APPENDIX · MODEL" title="MS-TANet is built on TSM" sub="A naming and attribution check." source="Gong et al., 2026, §4.1; Liu et al., 2021"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="TANet baseline">The cited TAM paper builds TANet by adding the Temporal Adaptive Module to a 2D CNN.</TextBlock><TextBlock label="02" title="MS-TANet">PingTactics describes TSM as the base; the full expansion of MS-TANet is not stated.</TextBlock></div></Frame>;
const S54: Page = () => <Frame layout="index" section="APPENDIX · REPRODUCIBILITY" title="Model details still needed for reproduction" sub="A concrete checklist for our own paper." source="Gong et al., 2026, §4.1; Tables 3, 5–6"><ol className="pt-numbered"><li>Window length and sample allocation at each scale</li><li>Feature fusion and attention placement</li><li>Training schedule, weights, code, and random seeds</li></ol></Frame>;
const S55: Page = () => <Frame layout="split" section="APPENDIX · PRIOR DATASETS" title="P²ANet is a stronger baseline than Table 2 suggests" sub="Compare annotation content, not only stored column names." source="Bian et al., 2024, §3; Gong et al., 2026, Table 2"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="P²ANet already records">Landing position, point outcomes, player identity, and stroke timestamps.</TextBlock><TextBlock label="02" title="PingTactics adds convenience">Explicit previous/next links and rally structure, with a tactical analysis example.</TextBlock></div></Frame>;
const S56: Page = () => <Frame layout="split" section="APPENDIX · PRIOR DATASETS" title="Scale and recency favor different datasets" sub="Choose the data for the research question." source="Bian et al., 2024; Gong et al., 2026"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="P²ANet">139,075 action clips across older matches; detection and finer labels.</TextBlock><TextBlock label="02" title="PingTactics">3,169 reported clips from 2023–2025; explicit rally links and outcomes.</TextBlock></div></Frame>;

export const notes: (string | undefined)[] = [
  "今天以 PingTactics 為案例，討論我們能從它學到哪些資料集設計方式、能拿它做什麼，以及要把自己的資料集寫成論文，需要準備哪些證據。這是論文原題與作者資訊；圖片取自本文 Table 7 的比賽畫面。來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，p. 1、Table 7。",
  "先用三拍脈絡看研究問題。前一拍是來球，這一拍是球員的動作，後面還有對手回應及得失分。只認出一個動作名稱，不一定看得出它在整段攻防中的意思。這張圖是我們的教學示意，不是論文原圖。來源：Gong et al., PingTactics，§1。",
  "先看 ViSTec 的想法。桌球很快，球拍又小，有時候連人都看不清楚。它就想：既然這一拍很模糊，能不能問問前一拍，提供一點線索？\n左邊是原文架構圖，不用追所有小方塊。先找出每次擊球，再用畫面猜技術；旁邊的圖則記錄不同技術通常怎麼接。每個點是一種技術，箭頭的權重代表接續關係。\n這張圖先從訓練資料的技術序列建立，訓練時還會調整。分類時把畫面分數和前一拍對應的轉移權重合起來，所以它不是寫死「上一拍是什麼，下一拍就一定是什麼」。\n來源：He et al., ViSTec (2024)，提供的 PDF pp. 1–4，Fig. 1、Eq. 7。https://doi.org/10.1609/aaai.v38i8.28692。原圖擷取自 Fig. 1，© 2024 AAAI，未改繪。",
  "前面看到，ViSTec 會用前一拍幫忙辨認眼前這拍。PingTactics 的 Introduction 則把問題整理成三個缺口。第一，桌球出手很快，動作不好辨認，所以作者拿多種模型測試，也提出 MS-TANet。第二，單看某一拍，很難知道對手怎麼接、最後誰得分，所以要分析接續動作和結果。第三，現有資料缺少夠細的時序與得分脈絡，所以作者做了 PingTactics，把前後拍和結果存進資料裡。\nTTStroke-21 偏重單拍，P²ANet 擅長密集動作偵測；作者想補的是回合層級的連結。這三個缺口與回應是原文第一章的研究邏輯，不代表後續實驗已把所有欄位或模型串成一套系統。\n來源：Gong et al., PingTactics，§1–2，參考文獻 [3]、[27]。https://doi.org/10.1145/3788868。",
  "這頁可以把整篇先抓成一句話：資料集是主角，另外兩部分是在展示它可以拿來做什麼。作者第一章列的三項貢獻是 PingTactics 的細粒度標註、動作辨識基準，以及四象限戰術分析。辨識實驗包括 MS-TANet，用來測資料能不能作為辨識基準；四象限分析則示範前後拍與得分標註可以怎麼用。\nMS-TANet 在方法與結論有介紹，但在 Introduction 的三項貢獻裡，並沒有單獨列成第四項。後面我們再檢查：兩種用途各自展示到什麼程度，有沒有真的連成全自動流程。\n來源：Gong et al., PingTactics，Abstract、§1、§4.1–4.2。https://doi.org/10.1145/3788868。",
  "這張是作者的總覽圖。我們先沿著它走一遍：從比賽影片開始，記下每一拍，再整理動作、時間、位置和結果。\n接著分兩條路。一條讓模型練習認動作；另一條把一拍接一拍的關係整理成表，看哪些攻防常常一起出現。後面會把這兩條路分開說。\n先記住一件事：這篇有做辨識實驗，也有分析戰術資料，但還沒有完整驗證「全自動辨識之後，給教練的建議到底準不準」。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 1，§1。DOI: https://doi.org/10.1145/3788868。\n補充：作者把每一拍放在回合裡，而不是當成互不相干的影片片段。這讓後續能重建序列，但論文的辨識與戰術實驗仍分開驗證。",
  "這頁先交代影片從哪裡來。作者收 2023 到 2025 年的 ITTF、WTT 和奧運官方轉播。球員是依 2025 年 3 月 27 日的世界排名挑出的五位非中國男單選手：張本智和、Hugo Calderano、Félix Lebrun、Truls Moregard、Patrick Franziska；另外加入樊振東和林詩棟。這是當時的取樣規則，不是今天的排名。\n影片要有固定的單一轉播視角，原始解析度至少 1080p、每秒至少 25 格，而且從發球到得分要能連續看見。中間切鏡、嚴重遮擋或畫面插入重播的回合會排除。這些條件有助標註清楚，但也讓資料主要代表高品質職業轉播。\n頁面下方的 3,169 是原文 §3.3 報告的已標註動作片段總數，不是回合數，也不是比賽場數。換成社團手機影片或不同程度球員，效果還要另外測。\n來源：Gong et al., PingTactics，Table 1、§3.1、§3.3。https://doi.org/10.1145/3788868。",
  "一筆資料可以想成一張「這一拍的小卡」。除了影片，還會記他打了什麼、什麼時候打、位置在哪裡，以及前後發生什麼事。\n論文把這些合在一起稱為 multimodal。這裡主要是影片加上多種標註，不是已經同時拿聲音、手環感測器和影片來做融合。\n另外也有回合編號、這是第幾拍、兩拍相隔多久。記住，資料有這些欄位，不代表每個辨識模型都把它們拿來當輸入。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 2；§3.2；§6。DOI: https://doi.org/10.1145/3788868。\n右側的 match → rally → stroke 是我們依標註欄位整理的資料結構；有明確鍵值和前後連結，其他人才能回查、修正與重做分析。",
  "這個流程很像先請電腦打草稿，再請懂桌球的人校稿。先切出回合，模型猜每次動作在哪裡，再用 CVAT 這個標註工具逐格修正。\n最後還要檢查：時間順序對不對？前後拍有沒有接錯？同一個回合的資訊有沒有互相矛盾？\n專家參與很有幫助，但我們還是會想知道：如果換另一組人來標，答案會不會很接近？這一段沒有提供完整的一致性數字，可以當成後續要追問的問題。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.2。DOI: https://doi.org/10.1145/3788868。",
  "這頁的 70%、10%、20% 是作者按整場比賽數設定的訓練、驗證、測試目標。相近畫面不會跨組，但三組仍有已知球員，所以主要測同一批球員在沒看過的比賽。\n右邊約 2,218、317、634 個片段，是我們把總數 3,169 直接乘上目標比例後四捨五入的估算，三個數字加起來是 3,169。論文沒有提供各組真正的片段數；因為每場比賽含有的片段數不同，按比賽切分後的實際筆數不一定等於這些估算值。講的時候要把「估算」兩個字帶出來。\n來源：Gong et al., PingTactics，§3.3、§5；片段估算由本報告計算。https://doi.org/10.1145/3788868。",
  "看結果前先問：怎樣才算一個好的資料集？畫面上的六個檢查點是我們整理的評估框架，分成資料本身和研究用途兩邊；它不是作者原文列出的六項資料集品質標準。\n原文確實有「六項」，但那是第 3.1 節篩選單個回合影片能不能收進資料集的條件：第一，整分維持固定的單一轉播視角；第二，原始解析度至少 1080p；第三，影格率至少 25 fps；第四，從發球或最早可見的一拍到得分都能連續看到；第五，沒有嚴重遮擋或長時間覆蓋球拍與球的畫面；第六，回合中沒有切鏡、重播或插入慢動作。\n這六項是在管影片收錄品質；畫面上的六個檢查點則是在問整個資料集可不可信、能不能支撐論文主張。兩種「六項」不能混為一談。後面每張結果圖都可以拿我們的框架來檢查。\n來源：Gong et al., PingTactics，§3.1、§3–5；Bian et al., P²ANet，§3；導讀整理。https://doi.org/10.1145/3788868。",
  "這張是原文 Fig. 3，先看每個回合有幾拍。多數回合偏短，少數較長。回合長度不一，會影響後續時間建模與戰術序列分析。",
  "這張是原文 Fig. 5，不同動作持續時間差很多。發球明顯較長，其他動作常不到一秒；這是多尺度時間建模的背景。",
  "左邊七個是作者拿來比較的模型：TSN、TSM、TANet、SlowFast、MoViNet、ViViT 和 VideoMAE V2。可以先不用背完，重點是它們看時間變化的方法、骨幹和影片取樣設定都不一樣。\n右邊的 MS-TANet 是作者在 TSM 基礎上加兩件事：用多尺度時間視窗，同時看短時間與較長時間的動作；再用自適應注意力，把比較重要的影格或片段權重提高。後面 Table 5 和 Table 6 會分別看這些設計與尺度數量的結果。\n模型大小、抽幾格影格和預訓練也不同，所以整張比較表不能把分數差距全算成某一個新零件的效果。\n來源：Gong et al., PingTactics，§4.1、Table 3。https://doi.org/10.1145/3788868。",
  "先把指標想成考試規則。Top-1 就是只能交一個答案，看答對多少；Top-5 像是可以交五個候選，正解在裡面就算過關，所以自然比較寬鬆。\nmAP 則是看各類別的排序表現再平均。本文還用了 Top-1 mAP、Top-5 mAP 這些名稱，但細節沒有寫得很完整，我們先照原表讀，不把它們跟正確率混在一起。\n如果你是教練，願意自己從五個候選裡挑，Top-5 可能有用；如果要完全自動統計，第一個答案能不能答對就更直接了。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§5.1 Metrics；Table 4。DOI: https://doi.org/10.1145/3788868。",
  "這張是原文 Table 4，所有模型比較的數字我們在這頁一次看完。四欄分別是 Top-1 ACC、Top-1 mAP、Top-5 ACC、Top-5 mAP；先認清楚欄位，再問誰最好。\nTop-1 ACC 最高是 VideoMAE V2 的 80.82%，MS-TANet 76.93%，MoViNet 76.17%，TSM 73.79%。Top-1 mAP 則是 MoViNet 81.35% 最高，VideoMAE V2 80.51%，MS-TANet 79.24%。Top-5 ACC 最高還是 VideoMAE V2，98.64%；MS-TANet 是 97.43%。Top-5 mAP 才是 MS-TANet 最高，97.52%，ViViT 緊跟在後面是 97.47%，只差 0.05 個百分點。\n所以 MS-TANet 在四個欄位中領先一欄，不是每欄第一。原文結論有一句稱它的 Top-1 領先，和這張表的 80.82% 不一致，報告時以表格為準。作者把 MS-TANet 描述成表現均衡、尤其擅長把正解排在前五名；我們可以把這當成作者對結果的解讀。\n還有一個差距要在這裡講：MS-TANet 的 Top-1 ACC 76.93% 與 MoViNet 的 76.17% 只差 0.76 個百分點。如果測試集約 630 筆，約等於五筆片段的差別。論文沒有報告多個隨機種子、標準差或信賴區間，也沒有同一批片段的成對預測，因此不能把這個小差距解讀成穩定排名。若要補強，應重跑多次，並按比賽估計差值的不確定性。\n來源：Gong et al., PingTactics，Table 4、§5.1、§6；差距與檢定需求為本報告的解讀。https://doi.org/10.1145/3788868。",
  "這張是原文 Table 5。「消融」就是把模型零件依表格設定加進去，看看整體分數怎麼變。先看 Top-1 ACC：TSM 基線是 73.79%，多尺度取樣那列 75.02%，自適應注意力那列 75.67%，完整 MS-TANet 是 76.93%。完整模型比基線高 3.14 個百分點。\n再看其他三欄：Top-1 mAP 從 78.45 到 79.24；Top-5 ACC 從 96.18 到 97.43；Top-5 mAP 從 94.91 到 97.52。完整模型在這次表格的四個指標都最高。作者據此認為多尺度取樣和注意力設計都有幫助；這是表格支援的實驗結果，後面就不重複逐欄報數字了。\n來源：Gong et al., PingTactics，Table 5、§5.2。https://doi.org/10.1145/3788868。",
  "上方保留原文 Table 6，下面的小折線圖是我們依表中數字重繪的輔助圖。折線圖把「一種尺度」設為零，畫出各指標增加了幾個百分點，所以它顯示的是差值，原表才是實際分數。\n先看 Top-1 ACC：一種 73.79%、兩種 75.02%、三種 76.93%、四種 76.50%、五種 75.80%。下方青色線在三種尺度最高，比一種尺度多 3.14 個百分點。\n三種時另外三個指標也都最高：Top-1 mAP 79.24%、Top-5 ACC 97.43%、Top-5 mAP 97.52%。作者因此選三種尺度，並猜測再增加可能帶來重複資訊或過度擬合；表格能直接證明的是這次三種最好，原因仍屬解釋。\n來源：Gong et al., PingTactics，Table 6、§5.2。輔助圖由 Table 6 數值計算並重繪。https://doi.org/10.1145/3788868。",
  "這張是原文 Table 7，三個案例可以一格一格讀。案例一的真實標籤是 Drive，模型卻判成 Step-around Drive；作者歸因於動作模糊。案例二的真實標籤是 Backhand Flip，預測成 Flip；兩者外觀很像。案例三的真實標籤是 Long Push，預測成 Control；作者標示的原因是遮擋。\n這三例讓我們看到快速動作、外觀相近和視線被擋住時會出什麼錯，但它們是代表案例，不是完整錯誤分布，不能由這張表推算各種錯誤的比例。後面的討論若提到模型限制，就回指這頁，不再重講案例。\n來源：Gong et al., PingTactics，Table 7、§5.3。https://doi.org/10.1145/3788868。",
  "前面模型回答的是「這段影片打了什麼」。戰術分析想再往前一步：對手怎麼接？這幾拍如何互相影響？最後這一分怎麼結束？資料集把前後拍和結果連起來，就是為了能問這種問題。目前最直接的用途是找出常見情境、回看影片，不能直接說某套打法能提升勝率。來源：Gong et al., PingTactics，§1、§4.2、§5.5。",
  "接下來的矩陣與熵，是從專家修正後的標註算出來。上面是論文有報告的流程；右邊是大家可能期待的全自動流程，但論文沒有拿模型預測標籤重建戰術圖。這個差別會影響我們如何解讀後面的成果。來源：Gong et al., PingTactics，§3.2、§4.2。",
  "這頁改用三個問題讀作者的方法。第一，某一拍後面通常接什麼？作者先數有方向的相鄰兩拍，再把每格次數除以這組配對總數，得到配對在該組的比例。它不是「這樣打就會贏」的機率。\n第二，配對是集中在少數幾格，還是很多種都出現？Shannon entropy 把這種分散程度壓成一個數字：H 等於負的、各格比例乘上對數再加總。值越高，分布越分散；不代表打得越好。\n第三，不同得分情境會不會有不同配對？作者用四個象限把序列方向和結果分開，下一頁就看原文 Fig. 6 怎麼分。這套是容易讀的描述性分析，原文沒有證明它比其他戰術方法更有效。\n來源：Gong et al., PingTactics，§4.2、Eq. 1–4；導讀整理。https://doi.org/10.1145/3788868。",
  "這頁要提醒大家，Fig. 6 的流程圖和後面真正畫出的矩陣，似乎不是同一套切法。照 Fig. 6，Q2 要同時符合「score 是 null」和「next_action 也是 null」。如果回合有完整標註，還在打就應該有下一拍；沒有下一拍通常表示這分已結束。所以 Q2 照這個流程應該很少。\n可是作者後面給 Q2 完整的機率矩陣，熵是 2.86，最常見配對的比例是 0.206。這不是一個幾乎空白的組別。再看 Fig. 7 的座標軸，左右是 A 先手或 B 先手；§5.5 說上下是回合繼續或這分結束。這才比較像實際矩陣的分法。\n因此我們的可能解釋是：Fig. 6 沒有完整反映作者建立矩陣的規則。這是比較原圖與數值後的推論，論文沒有提供足夠程式或逐筆資料讓我們確認實作。接下來看矩陣，會先依圖上的座標軸讀，不把 Fig. 6 的每個判斷框硬套上去。\n來源：Gong et al., PingTactics，Figs. 6–8、§4.2、§5.4–5.5.1。https://doi.org/10.1145/3788868。",
  "這頁統一用指定球員的角度說結果。選定一位球員後，這一分最後是他拿到，就是「得分」；最後是對手拿到，就是「失分」。如果雙方還在來回，這一分尚未結束，先算「回合繼續」。\n四象限把動作先後和回合結果放在一起，讓我們分開看不同情境下常出現哪些動作配對。等一下看 Hugo 的個案，就以 Hugo 本人為指定球員：他拿下一分是得分，對手拿下一分是失分。\n來源：Gong et al., PingTactics，Fig. 7、§5.5.2。https://doi.org/10.1145/3788868。",
  "這張是 Fig. 7 的配對次數矩陣，先看軸再看數字。橫向右半部是 A 先手，左半部是 B 先手；縱向上半部是回合繼續，下半部是這一分結束。圖上的 Success／Fail 可以先當作「還在打／這分結束」，不是 A 已經贏或輸。這套圖表分法和上一頁討論的 Fig. 6 流程不完全對得上，因此後面的矩陣都先依座標軸解讀。\n每一格數的是有方向的相鄰兩拍，例如發球接擺短和擺短接發球是不同格。四個區塊不是球台上的位置；而且它只記相鄰兩拍，還不是完整三拍戰術。\n來源：Gong et al., PingTactics，Fig. 7、§4.2、§5.5.1。https://doi.org/10.1145/3788868。",
  "這張是 Fig. 8，把各象限的次數換成該組內的配對比例。沿用前一頁的讀法：左右分誰先手，上下分回合繼續或這分結束。作者指出，Q1、Q2 裡發球接擺短較常見；Q3、Q4 常看到反手動作接續。\n特別看 Q2，最常見配對比例是 0.206，而且整組有完整矩陣。這也是為什麼不能只按 Fig. 6 的「沒有下一拍」分支去理解 Q2。\n但「常見」不等於「有效」。0.206 是該組裡的配對占比，不是 20.6% 的勝率。零值也可能是這批資料沒有觀測到，樣本少時要小心。\n來源：Gong et al., PingTactics，Fig. 8、§5.4；圖表分組依 Fig. 7 與 §5.5.1 解讀。https://doi.org/10.1145/3788868。",
  "這頁的四個熵值來自論文正文；長條是我們依數值重繪。沿用 Fig. 7 矩陣的上下分組讀：Q1、Q2 在回合繼續的上半部，Q3、Q4 在這分結束的下半部；左右再分誰先手。這裡的「結束」不自動等於指定球員得分，得分或失分還要看個案中的選手與左右位置。\n數值依序是 Q1 2.98、Q2 2.86、Q3 3.18、Q4 3.19。前兩組的配對較集中，後兩組較分散。尤其 Q2 的熵有 2.86，也顯示它有可分析的分布。熵只看分布多不多樣，不代表打法比較好；原文沒有清楚寫 log 的底數，所以不標 bits。\n來源：Gong et al., PingTactics，Fig. 7、§5.4、Eq. 4；矩陣讀法參照 §5.5.1。https://doi.org/10.1145/3788868。",
  "現在指定 Hugo Calderano 當主角，原文個案只用測試集的比賽。Fig. 9 的橫向右半部是 Hugo 先手，左半部是對手先手；上半部回合還在打，下半部這分已結束。作者在這個個案把右下角當作 Hugo 得分，左下角當作他失分。\n先照這些軸找常見配對，例如發球接擺短、攻球接攻球，當成回看影片的線索。圖上的比例是各組內的占比，不是改用這種打法就會贏的機率。下一頁再看 Hugo 得分和失分時，哪些終局動作較常出現。\n來源：Gong et al., PingTactics，Fig. 9、§5.5.1–5.5.2。https://doi.org/10.1145/3788868。",
  "這張是原文 Fig. 10，我們直接照作者 §5.5.2 的分析讀，但先提醒：這些數字是各自分組內的比例，不是某個動作的勝率。\n作者說，在 Hugo 得分的 Q4 裡，Backhand Flip 作為終局動作占 0.25；Drive 和 Step-around Drive 各占 0.15，Flip 占 0.144。Fig. 9 裡 Backhand Flip → null 的配對占 Q4 的 0.15，作者因此把反手搶攻視為他重要的終結方式，並把整體風格解讀成快速、主動的進攻。\n再看 Hugo 失分的 Q3。原文指出，對手發球後 Hugo 反手擰拉失敗這種配對占該象限 0.143；在讓他失分的對手終局動作裡，Drive 占 0.334、Flip 占 0.144、Backhand Flip 和 Drop Shot 各占 0.12。作者據此認為他遇到強勢進攻與發球後的回應時有弱點，建議加強這些情境的防守。\n這些是作者對 Fig. 9–10 的解讀，可以當成回看影片、設計訓練的線索；但不能念成「反手擰拉勝率 25%」或「遇到 Drive 有 33.4% 會輸」。若要驗證戰術效益，還得補上各種動作的全部嘗試次數和條件得分率。\n來源：Gong et al., PingTactics，Figs. 9–10、§5.5.2。https://doi.org/10.1145/3788868。",
  "這裡先用作者自己的角度收束：第一，資料集把前後拍與回合結果連成關係標註；第二，作者用多種模型建立辨識基準；第三，用矩陣展示可以從資料描述球員互動。這些是作者宣稱和展示的層次。下一段再談我們認為還需要哪些驗證。",
  "前面看完作者做了什麼，接下來我們換個角度：這些證據，真的有回答一開始想解決的問題嗎？先看位置。\n摘要和研究特色都強調位置資訊。可是翻到標註方法，只說是擊球當下所在的球台區域。我們不知道到底切成幾區、邊界在哪裡，別人就不容易照著同一套規則重做。\n更關鍵的是，後面的模型比較沒有展示把位置標註餵進去，也沒有比較加了位置會差多少；戰術矩陣同樣沒有按位置分開。這不是說位置一定沒用，而是這篇還沒有用實驗說明它的價值。\n想像同樣叫 Drive，站得很近和已經退到遠台，可能完全是不同情境。很自然的下一步，就是補清楚分區，再比較有沒有位置資訊時，判斷會不會改變。這裡說的是「位置標註沒有被明確使用」，不是說影片裡完全沒有位置線索。\n來源：Gong et al., PingTactics，摘要、§1、§3.2（Player Positions）、§4.1–4.2、§5。https://doi.org/10.1145/3788868。評論依提供的論文正文，未另行驗證資料檔或程式。",
  "前面說資料集有兩種用途，這頁回頭看它們有沒有接在一起。辨識那條路，是在已經切好的片段上，讓 MS-TANet 等模型猜動作；戰術那條路，是直接拿資料集裡經過人工修正的標籤，去數相鄰動作和得失分。\n所以比較準確的說法是：作者用模型與四象限方法，分別展示資料集的兩種用途；論文沒有驗證一套從連續影片自動找動作、預測類別，再產生戰術結論的端到端系統。標註時雖然有模型先猜邊界，但那是製作資料的輔助，不是辨識實驗的時間定位結果。\n下一步可以真的把模型預測接到戰術矩陣，看看辨識錯誤會不會改變模式排序或結論。\n來源：Gong et al., PingTactics，Fig. 1、§3.2、§4.1–4.2、§5.1、§5.4–5.5。https://doi.org/10.1145/3788868。這是依文中實驗流程所作的評論。",
  "這頁回頭討論第 16 頁 Table 4 已經看到的小差距。重點不是再念一次排名，而是問：這個差距穩不穩？原文只有單次結果，沒有多個隨機種子或信賴區間。若要支持模型優劣的說法，可以補多次訓練、同一測試片段的成對預測，並按比賽估計不確定性。數字與逐欄解讀都放在第 16 頁的備忘錄。\n來源：Gong et al., PingTactics，Table 4；導讀建議。",
  "現在用三拍示意說明問題：同樣是擺短接攻球，可能有不同的前置發球與站位安排。論文的矩陣只計相鄰兩拍，所以這些歷史被放在同一格。落點、旋轉、位置和比分壓力也沒有放進配對統計。這不等於作者正式建立了一階馬可夫模型；我們只說它是兩拍配對分布。來源：Gong et al., PingTactics，§4.2；導讀示意。",
  "作者報告的是次數、正規化頻率和熵，能描述常見配對，不能直接回答「用了它之後比較容易得分嗎」。若要測效益，可以算每種轉換後得分的條件比例，同時報樣本數和信賴區間；再用沒看過的回合或專家評估，看這些模式是否有用。來源：Gong et al., PingTactics，§4–5；導讀建議。",
  "那其他研究怎麼評估？這張表依目的整理。\n最經典的是三段指標法：把一分拆成發搶、接搶、相持三段，算每段的得分率和使用率，國內外很多桌球研究、甚至國家隊備戰都用這套。之後也延伸出四段法，和把頻率跟得分率合起來的戰術效益模型。\n第二類是馬可夫鏈模擬：用轉移機率模擬比賽，再問「多用一點這個戰術，勝率會變多少」，而且會先檢查模擬的結果跟真實比賽對不對得上。Tac-Simur 更進一步，用二階模型模擬，再找專家評估系統有沒有用。\n第三類是預測型的基準，例如羽球的 ShuttleNet，在沒看過的回合預測下一拍，用交叉熵和誤差來評分。足球的 VAEP 則替每個動作算出它讓得分機率增加或減少多少。\n對 PingTactics 來說，最直接的補強是：報告每種轉換的得分率與信賴區間，再在測試集做下一拍預測。\n\n來源：Wu et al. (1988) 三段指標法，見 BMC Sports Sci Med Rehabil 文獻回顧 https://doi.org/10.1186/s13102-021-00283-3；前六板戰術效益模型 https://pmc.ncbi.nlm.nih.gov/articles/PMC9741712；Pfeiffer et al. (2010)；Wang et al., Tac-Simur, IEEE TVCG 26(1), 2020, DOI: https://doi.org/10.1109/TVCG.2019.2934630；Wang et al., ShuttleNet, AAAI 2022, DOI: https://doi.org/10.1609/aaai.v36i4.20341；Decroos et al., VAEP, KDD 2019, https://arxiv.org/abs/1802.07127。",
  "所以哪個比較好？要先問拿來做什麼。想訓練或比較辨識模型、做時間定位，選 P²ANet，量大、類別細、品質有數字。想研究戰術序列或分析特定選手，PingTactics 的結構比較順手。\n最後留一個可以做的專題：P²ANet 本身就有時間、落點和得失分，把它串成回合，就能用大四十倍的資料，重跑 PingTactics 的象限分析，看看那些戰術結論還站不站得住。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），§3–4；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3–5；導讀整理。",
  "如果我們要做自己的資料集，第一步不是一直收影片，而是先寫清楚：舊資料回答不了什麼？新增哪個欄位後，哪個任務才可能被研究？",
  "標註規範要能讓別人照做。尤其位置怎麼分區、不同標註者是否一致、修改過哪些邊界，都需要清楚紀錄。",
  "假設論文宣稱能跨球員使用，就要真的做沒看過的球員測試。若宣稱能支援戰術，就要檢驗模型預測的標籤畫出的戰術結果。",
  "資料集論文要讓讀者看到新欄位真的有用。除了基準分數，最好展示一個舊資料做不了的下游分析，並用結果或專家檢驗。",
  "寫作時把三件事分清楚：實際觀察、可能解釋、已經驗證的效果。樣本、分母、切分方式、失敗案例都要報清楚。",
  "最後把我們想學的做法接成一條線：先定義並檢查標註，再設計符合主張的基準實驗，接著展示這些新欄位到底讓什麼分析成為可能。每一步都要留下讓別人能重做的規範與資料。這是從 PingTactics 的優點和限制整理出的研究設計建議。",
  "附錄留一個命名問題供提問：MS-TANet 原文說以 TSM 為基礎；基線 TANet 則源自 TAM 論文。不能因名字相近就說兩者是同一架構。",
  "如果要重做作者模型，我們還需要尺度視窗長度、八段怎麼分配、特徵怎麼融合、注意力放在哪，以及訓練設定。寫自己的資料集論文時，這些也要給別人查得到。",
  "P²ANet 原文也記錄落點、得失分、球員和時間戳。PingTactics 比較實用的新增，是把前後拍和回合結構明確存成欄位，再做戰術分析。",
  "P²ANet 約十三萬九千個片段，PingTactics 報告三千一百多個；前者量與偵測任務有優勢，後者資料較新且回合關係現成可用。選哪個要看自己的研究問題。",
  "最後列出主要來源。PingTactics 是本次個案；P²ANet 幫助比較資料規模、標註和偵測任務；ViSTec 說明前一拍的脈絡如何用於辨識。戰術效益評估的延伸研究在前面已介紹，正式引用時要再核對原文與版本。",
];
export const meta: SlideMeta = { title: "PingTactics | Dataset design, evidence, and tactical analysis", createdAt: "2026-12-16T07:35:38.244Z" };
export default [S01, S02, S03, S04, S05, S06, S08, S09, S11, S12, DatasetTest, S13, S14, S16, S17, S18, S20, S22, S24, WhyTactics, S26, WhyStats, S27, S28, S29, S31, S33, S34, S35, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S53, S54, S55, S56, S51] satisfies Page[];
