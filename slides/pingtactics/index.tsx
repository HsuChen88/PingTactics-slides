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
const S01: Page = () => <Frame layout="statement" section="PAPER SEMINAR" title="PingTactics" sub="A dataset for action recognition and tactical analysis" source="Gong et al., ACM TOMM 2026"><div className="pt-claim">From isolated strokes to rally-level evidence</div><div className="pt-detail">What can this paper teach us about building and publishing our own dataset?</div></Frame>;
const S02: Page = () => <Frame layout="statement" section="INTRODUCTION" title="The question behind the dataset" sub="Why does the same stroke mean different things?" source="PingTactics, §1"><div className="pt-claim">A stroke gains meaning from what came before, what follows, and who wins the point.</div><div className="pt-detail">This is the gap between recognizing an action and studying tactics.</div></Frame>;
const S03: Page = () => <Frame layout="figureSplit" section="INTRODUCTION" title="Earlier work used the previous stroke as context" sub="ViSTec combines visual evidence and stroke transitions." source="He et al., 2024, Fig. 1"><div style={{display:"grid",gridTemplateColumns:"1.35fr .85fr",gap:76,alignItems:"start"}}><Fig src={vistecFramework} alt="Earlier work used the previous stroke as context" h={550}/><TextBlock label="READ THE FIGURE" title="What it shows">A graph of stroke transitions helps classify a visually ambiguous stroke.</TextBlock></div></Frame>;
const S04: Page = () => <Frame layout="split" section="INTRODUCTION" title="Why build PingTactics?" sub="Existing datasets answer different questions." source="Gong et al., 2026, §2.1"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="TTStroke-21 / P²ANet">Single-stroke recognition and dense action detection.</TextBlock><TextBlock label="02" title="PingTactics">Annotates previous and next strokes, rally links, and point outcomes.</TextBlock></div></Frame>;
const S05: Page = () => <Frame layout="index" section="INTRODUCTION" title="Three contributions claimed by the authors" sub="Read these as claims to test against the results." source="Gong et al., 2026, §1"><div style={{maxWidth:1510}}><TextBlock label="01" title="A multimodal, relational stroke dataset"/><TextBlock label="02" title="Action-recognition benchmarks"/><TextBlock label="03" title="Quadrant-based tactical analysis"/></div></Frame>;
const S06: Page = () => <Frame layout="figure" section="INTRODUCTION" title="One dataset supports two research tracks" sub="The paper’s overall framework." source="Gong et al., 2026, Fig. 1"><Fig src={framework} alt="One dataset supports two research tracks" h={610}/></Frame>;
const S07: Page = () => <Frame layout="statement" section="INTRODUCTION" title="The central design choice" sub="What the overview implies." source="Gong et al., 2026, Fig. 1; §3"><div className="pt-claim">Store each stroke in a rally, not as a disconnected video clip.</div><div className="pt-detail">The paper then evaluates recognition and describes tactical patterns on separate tracks.</div></Frame>;
const S08: Page = () => <Frame layout="split" section="STUDY DESIGN" title="Sampling defines what a dataset can represent" sub="Seven elite male players from 2023–2025 broadcasts." source="Gong et al., 2026, Table 1; §3.1"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Source">ITTF, WTT, and Olympic match footage; at least 1080p and 25 fps.</TextBlock><TextBlock label="02" title="Scope">Strong contemporary players, but limited demographic and playing-style coverage.</TextBlock></div></Frame>;
const S09: Page = () => <Frame layout="figureSplit" section="STUDY DESIGN" title="Annotate the rally, not only the stroke" sub="The annotation hierarchy." source="Gong et al., 2026, Fig. 2"><div style={{display:"grid",gridTemplateColumns:"1.35fr .85fr",gap:76,alignItems:"start"}}><Fig src={annotation} alt="Annotate the rally, not only the stroke" h={550}/><TextBlock label="READ THE FIGURE" title="What it shows">Action, position, time, previous/next stroke, rally ID, and point outcome.</TextBlock></div></Frame>;
const S10: Page = () => <Frame layout="statement" section="STUDY DESIGN" title="A reusable data record" sub="The annotation schema is the paper’s most transferable idea." source="Gong et al., 2026, §3.2"><div className="pt-claim">Match → rally → stroke → links → outcome</div><div className="pt-detail">Explicit keys make sequence reconstruction, validation, and later analyses possible.</div></Frame>;
const S11: Page = () => <Frame layout="index" section="STUDY DESIGN" title="How the labels were produced" sub="A semi-automatic workflow with expert revision." source="Gong et al., 2026, §3.2"><div style={{maxWidth:1510}}><TextBlock label="01" title="Segment continuous rallies"/><TextBlock label="02" title="Generate provisional boundaries and labels"/><TextBlock label="03" title="Revise in CVAT and validate temporal links"/></div></Frame>;
const S12: Page = () => <Frame layout="statement" section="STUDY DESIGN" title="Split by match to reduce leakage" sub="The reported target is 70 / 10 / 20." source="Gong et al., 2026, §5"><div className="pt-claim">Keep every clip from one match in the same partition.</div><div className="pt-detail">This evaluates unseen matches of known players; it is not a leave-one-player-out test.</div></Frame>;
const DatasetTest: Page = () => <Frame layout="split" section="STUDY DESIGN · EVALUATION" title="How can we test the quality of a dataset?" sub="Decide what evidence is needed before reading benchmark scores." source="Gong et al., 2026, §§3–5; Bian et al., 2024, §3; discussion synthesis"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="DATA EVIDENCE" title="Can we trust and reuse the labels?">Coverage across players and matches<br/>Clear annotation rules and agreement<br/>Provenance, splits, and accessible metadata</TextBlock><TextBlock label="RESEARCH EVIDENCE" title="Does the dataset enable its claim?">Strong and relevant task baselines<br/>Uncertainty and unseen-match evaluation<br/>A distinctive downstream analysis</TextBlock></div></Frame>;
const S13: Page = () => <Frame layout="figure" section="RESULTS · DATA" title="Strokes are short and rallies vary in length" sub="Original distribution plots." source="Gong et al., 2026, Figs. 3, 5"><Fig src={density} alt="Strokes are short and rallies vary in length" h={610}/></Frame>;
const S14: Page = () => <Frame layout="figure" section="RESULTS · DATA" title="Stroke duration differs by class" sub="Original duration plot." source="Gong et al., 2026, Fig. 5"><Fig src={duration} alt="Stroke duration differs by class" h={610}/></Frame>;
const S15: Page = () => <Frame layout="statement" section="RESULTS · DATA" title="Authors’ takeaway: time scale matters" sub="Based on Figs. 3 and 5." source="Gong et al., 2026, §3.3"><div className="pt-claim">Most rallies contain roughly 2–7 strokes; non-serve actions are usually brief.</div><div className="pt-detail">This motivates testing temporal models at more than one scale.</div></Frame>;
const S16: Page = () => <Frame layout="split" section="STUDY DESIGN" title="Two recognition questions" sub="Use the paper’s original benchmark settings." source="Gong et al., 2026, §4.1; Table 3"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Baselines">TSN, TSM, TANet, SlowFast, MoViNet, ViViT, and VideoMAE V2.</TextBlock><TextBlock label="02" title="MS-TANet">TSM backbone with multi-scale sampling and adaptive attention.</TextBlock></div></Frame>;
const S17: Page = () => <Frame layout="index" section="STUDY DESIGN" title="Define “best” before ranking models" sub="Different metrics answer different questions." source="Gong et al., 2026, §5.1"><div style={{maxWidth:1510}}><TextBlock label="01" title="Top-1 accuracy: one predicted label"/><TextBlock label="02" title="Top-5 accuracy: is truth among five labels?"/><TextBlock label="03" title="mAP: ranking across action classes"/></div></Frame>;
const S18: Page = () => <Frame layout="figure" section="RESULTS · RECOGNITION" title="Baseline rankings change with the metric" sub="Original Table 4, enlarged." source="Gong et al., 2026, Table 4"><Fig src={resultsTable} alt="Baseline rankings change with the metric" h={610}/></Frame>;
const S19: Page = () => <Frame layout="statement" section="RESULTS · RECOGNITION" title="Authors’ result: no single model wins every column" sub="Read Table 4 by metric." source="Gong et al., 2026, Table 4"><div className="pt-claim">VideoMAE V2 leads Top-1 accuracy at 80.82%.</div><div className="pt-detail">MS-TANet leads Top-5 mAP at 97.52%; model selection depends on the intended metric.</div></Frame>;
const S20: Page = () => <Frame layout="figure" section="RESULTS · RECOGNITION" title="Does the full model improve on TSM?" sub="Original Table 5." source="Gong et al., 2026, Table 5"><Fig src={ablationTable} alt="Does the full model improve on TSM?" h={610}/></Frame>;
const S21: Page = () => <Frame layout="statement" section="RESULTS · RECOGNITION" title="Authors’ result: +3.14 percentage points" sub="Compare baseline TSM with the full MS-TANet." source="Gong et al., 2026, Table 5"><div className="pt-claim">Top-1 accuracy rises from 73.79% to 76.93%.</div><div className="pt-detail">This is the measured baseline-to-full-model change in Table 5.</div></Frame>;
const S22: Page = () => <Frame layout="figure" section="RESULTS · RECOGNITION" title="How many temporal scales helped?" sub="Original Table 6." source="Gong et al., 2026, Table 6"><Fig src={scalesTable} alt="How many temporal scales helped?" h={610}/></Frame>;
const S23: Page = () => <Frame layout="statement" section="RESULTS · RECOGNITION" title="Authors’ result: three scales performed best" sub="This is a result for the reported setup." source="Gong et al., 2026, §5.2; Table 6"><div className="pt-claim">More temporal scales did not keep improving performance.</div><div className="pt-detail">The authors suggest redundant information or overfitting as possible explanations.</div></Frame>;
const S24: Page = () => <Frame layout="figure" section="RESULTS · RECOGNITION" title="Where does action recognition fail?" sub="Original Table 7." source="Gong et al., 2026, Table 7"><Fig src={failures} alt="Where does action recognition fail?" h={610}/></Frame>;
const S25: Page = () => <Frame layout="statement" section="RESULTS · RECOGNITION" title="Authors’ examples: blur, occlusion, similar strokes" sub="Three qualitative failures." source="Gong et al., 2026, §5.3; Table 7"><div className="pt-claim">These cases suggest what additional visual or temporal information to test.</div><div className="pt-detail">Three examples do not quantify the overall error distribution.</div></Frame>;
const WhyTactics: Page = () => <Frame layout="statement" section="STUDY DESIGN · TACTICS" title="Why analyze tactics after recognizing strokes?" sub="The dataset is intended to support questions about interaction, not only labels." source="Gong et al., 2026, §§1, 4.2, 5.5"><div className="pt-claim">Recognition says what happened. Tactical analysis asks how players responded and how a point ended.</div><div className="pt-detail">The immediate use is to find patterns and replay candidates; useful coaching recommendations still need outcome-based validation.</div></Frame>;
const S26: Page = () => <Frame layout="statement" section="STUDY DESIGN · TACTICS" title="Tactical results use curated labels" sub="The recognition and tactical tracks are separate." source="Gong et al., 2026, §3.2; §4.2"><div className="pt-claim">The matrices are computed from manually revised annotations.</div><div className="pt-detail">The paper does not show the same analysis reconstructed from model predictions.</div></Frame>;
const WhyStats: Page = () => <Frame layout="index" section="STUDY DESIGN · TACTICS" title="Why these tactical statistics?" sub="Match each measure to a question it can answer." source="Gong et al., 2026, §4.2, Eqs. 1–4; our interpretation"><div style={{display:"grid",gridTemplateColumns:"510px 1fr",columnGap:80,rowGap:0,maxWidth:1540,fontSize:31,lineHeight:1.45}}><div style={{padding:"18px 0",borderTop:`1px solid ${line}`}}>Which situation?</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`,color:teal}}>Four outcome quadrants</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`}}>What reply is common?</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`,color:teal}}>Directed pair counts</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`}}>How do groups differ?</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`,color:teal}}>Normalized frequencies</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`}}>How varied are replies?</div><div style={{padding:"18px 0",borderTop:`1px solid ${line}`,color:teal}}>Entropy</div></div><div className="pt-note" style={{marginTop:24,fontSize:29}}>These are interpretable descriptions, not tests of tactical effectiveness.</div></Frame>;
const S27: Page = () => <Frame layout="figure" section="RESULTS · TACTICS" title="Fig. 6 assigns strokes to four quadrants" sub="Inspect the rule before reading the heatmaps." source="Gong et al., 2026, Fig. 6"><Fig src={quadrantLogic} alt="Fig. 6 assigns strokes to four quadrants" h={610}/></Frame>;
const S28: Page = () => <Frame layout="split" section="RESULTS · TACTICS" title="What Fig. 6 intends—and what it leaves unclear" sub="Keep this distinction in mind for Figs. 7–10." source="Gong et al., 2026, Fig. 6; §§4.2–5.5"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Authors’ method">Four quadrants organize stroke pairs by rally continuation and point outcome.</TextBlock><TextBlock label="02" title="Our reading">The paired axis switches between previous and next stroke, while Success/Fail is used inconsistently. State win/loss explicitly.</TextBlock></div></Frame>;
const S29: Page = () => <Frame layout="figure" section="RESULTS · TACTICS" title="Count directed stroke pairs" sub="Original Fig. 7." source="Gong et al., 2026, Fig. 7"><Fig src={matrixCount} alt="Count directed stroke pairs" h={610}/></Frame>;
const S30: Page = () => <Frame layout="statement" section="RESULTS · TACTICS" title="Authors’ method: aggregate adjacent transitions" sub="One matrix cell counts one ordered stroke pair." source="Gong et al., 2026, §4.2, Eqs. 1–2"><div className="pt-claim">Serve → Drop Shot differs from Drop Shot → Serve.</div><div className="pt-detail">A high count describes frequency, not tactical effectiveness.</div></Frame>;
const S31: Page = () => <Frame layout="figure" section="RESULTS · TACTICS" title="Which stroke pairs are common?" sub="Original Fig. 8." source="Gong et al., 2026, Fig. 8"><Fig src={matrixProb} alt="Which stroke pairs are common?" h={610}/></Frame>;
const S32: Page = () => <Frame layout="statement" section="RESULTS · TACTICS" title="Authors’ observation: patterns differ by quadrant" sub="Read every probability with its denominator." source="Gong et al., 2026, §5.4; Fig. 8"><div className="pt-claim">Serve → Drop Shot is prominent in Q1/Q2; backhand exchanges appear in Q3/Q4.</div><div className="pt-detail">These are normalized frequencies, not the probability of winning after choosing a tactic.</div></Frame>;
const S33: Page = () => <Frame layout="statement" section="RESULTS · TACTICS" title="Entropy describes variety, not quality" sub="The paper reports four quadrant-level values." source="Gong et al., 2026, §5.4, Eq. 4"><div className="pt-claim">Q1/Q2 are more concentrated; Q3/Q4 are more dispersed.</div><div className="pt-detail">A dispersed action distribution can still be ineffective.</div></Frame>;
const S34: Page = () => <Frame layout="figure" section="RESULTS · CASE STUDY" title="From group patterns to Calderano" sub="Original Fig. 9." source="Gong et al., 2026, Fig. 9"><Fig src={hugoMatrix} alt="From group patterns to Calderano" h={610}/></Frame>;
const S35: Page = () => <Frame layout="figure" section="RESULTS · CASE STUDY" title="How do Calderano points end?" sub="Original Fig. 10." source="Gong et al., 2026, Fig. 10"><Fig src={hugoOutcomes} alt="How do Calderano points end?" h={610}/></Frame>;
const S36: Page = () => <Frame layout="statement" section="RESULTS · CASE STUDY" title="Authors’ takeaway: a replay list for coaching" sub="These shares identify moments worth revisiting." source="Gong et al., 2026, §5.5; Figs. 9–10"><div className="pt-claim">Backhand Flip accounts for 0.250 of reported winning endings; opponent Drive for 0.334 of losing endings.</div><div className="pt-detail">These are shares of terminal examples, not action-specific success rates.</div></Frame>;
const S37: Page = () => <Frame layout="index" section="DISCUSSION · AUTHORS" title="What the paper claims to contribute" sub="Condensed from the authors’ discussion and conclusion." source="Gong et al., 2026, §6"><div style={{maxWidth:1510}}><TextBlock label="01" title="Relational annotations support new questions"/><TextBlock label="02" title="Recognition benchmarks validate one task"/><TextBlock label="03" title="Tactical matrices reveal descriptive patterns"/></div></Frame>;
const S38: Page = () => <Frame layout="split" section="DISCUSSION · OUR ASSESSMENT" title="A labeled feature needs an evaluated use" sub="The paper emphasizes positional dynamics." source="Gong et al., 2026, Abstract; §§3–5"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="What exists">Position at contact is mentioned in the annotations.</TextBlock><TextBlock label="02" title="What is missing">Zone boundaries and a position-conditioned recognition or tactical analysis.</TextBlock></div></Frame>;
const S39: Page = () => <Frame layout="split" section="DISCUSSION · OUR ASSESSMENT" title="Connect recognition to the final analysis" sub="A dataset paper should test its intended pipeline." source="Gong et al., 2026, §§3–5"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Reported">Classification on annotated clips; tactics from curated labels.</TextBlock><TextBlock label="02" title="Needed">Temporal detection and tactics computed from predicted labels, with error propagation measured.</TextBlock></div></Frame>;
const S40: Page = () => <Frame layout="statement" section="DISCUSSION · OUR ASSESSMENT" title="Small model gaps need uncertainty estimates" sub="MS-TANet 76.93% vs MoViNet 76.17% Top-1." source="Gong et al., 2026, Table 4"><div className="pt-claim">The gap is 0.76 percentage points.</div><div className="pt-detail">Multiple seeds, paired predictions, and match-level confidence intervals would make ranking more credible.</div></Frame>;
const S41: Page = () => <Frame layout="statement" section="DISCUSSION · OUR ASSESSMENT" title="Two strokes do not capture an entire tactic" sub="The paper counts adjacent pairs." source="Gong et al., 2026, §4.2"><div className="pt-claim">Longer history, placement, spin, position, and score pressure remain outside the matrix.</div><div className="pt-detail">Counting pairs alone does not establish a first-order Markov assumption.</div></Frame>;
const S42: Page = () => <Frame layout="statement" section="DISCUSSION · OUR ASSESSMENT" title="Descriptive patterns are not tactical value" sub="Counts, normalized frequencies, and entropy are descriptive." source="Gong et al., 2026, §§4–5"><div className="pt-claim">A useful next target is P(point won | transition), with its sample count and uncertainty.</div><div className="pt-detail">Prediction on held-out rallies and expert evaluation would test whether a pattern helps decisions.</div></Frame>;
const S43: Page = () => <Frame layout="split" section="DISCUSSION · RELATED METHODS" title="How other studies evaluate tactical value" sub="Keep this in the main argument." source="Wu et al., 1988; Pfeiffer et al., 2010; Tac-Simur, 2020; ShuttleNet, 2022"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Outcome-oriented">Three-stage table-tennis analysis uses scoring and usage rates; simulation estimates the effect on match win rate.</TextBlock><TextBlock label="02" title="Prediction-oriented">Held-out next-stroke or rally-outcome prediction and expert assessment test practical value.</TextBlock></div></Frame>;
const S44: Page = () => <Frame layout="split" section="DISCUSSION · DATASET COMPARISON" title="Borrow from both PingTactics and P²ANet" sub="The stronger choice depends on the research task." source="Bian et al., 2024; Gong et al., 2026"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="P²ANet">Large, detailed action detection with quantified annotation quality.</TextBlock><TextBlock label="02" title="PingTactics">Explicit rally links and point outcomes for sequence-oriented analysis.</TextBlock></div></Frame>;
const S45: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="A publishable dataset begins with a precise claim" sub="Define the contribution before collecting more video." source="Derived from Gong et al., 2026; Bian et al., 2024"><div style={{maxWidth:1510}}><TextBlock label="01" title="What task is newly possible?"/><TextBlock label="02" title="What annotation is uniquely needed?"/><TextBlock label="03" title="Which previous dataset is the real baseline?"/></div></Frame>;
const S46: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Design the data so others can rebuild each example" sub="Turn the annotation workflow into a reproducible protocol." source="Derived from Gong et al., 2026, §3"><div style={{maxWidth:1510}}><TextBlock label="01" title="Release field definitions and zone boundaries"/><TextBlock label="02" title="Track match / rally / stroke IDs and provenance"/><TextBlock label="03" title="Measure inter-annotator agreement and corrections"/></div></Frame>;
const S47: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Make evaluation match the promised use" sub="A benchmark is more than one accuracy table." source="Derived from Gong et al., 2026, §5"><div style={{maxWidth:1510}}><TextBlock label="01" title="Split by match; test unseen players if claimed"/><TextBlock label="02" title="Report seeds, confidence intervals, and class-wise errors"/><TextBlock label="03" title="Test the end-to-end result from predicted labels"/></div></Frame>;
const S48: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Show what the new dataset enables" sub="A paper needs evidence beyond dataset size." source="Derived from Gong et al., 2026; related tactical studies"><div style={{maxWidth:1510}}><TextBlock label="01" title="Reproduce baseline tasks and strong comparators"/><TextBlock label="02" title="Demonstrate one distinctive downstream analysis"/><TextBlock label="03" title="Validate tactical utility against outcomes or experts"/></div></Frame>;
const S49: Page = () => <Frame layout="index" section="FOR OUR DATASET" title="Write claims at the level the evidence supports" sub="Separate observations, hypotheses, and validated effects." source="Derived from Gong et al., 2026, §§5–6"><div style={{maxWidth:1510}}><TextBlock label="01" title="State what is annotated and what models use"/><TextBlock label="02" title="Define denominators, labels, and evaluation protocols"/><TextBlock label="03" title="Discuss population scope, leakage, and failure cases"/></div></Frame>;
const S50: Page = () => <Frame layout="statement" section="CONCLUSION" title="The lesson for our own dataset paper" sub="From PingTactics to a stronger study design." source="Gong et al., 2026; discussion synthesis"><div className="pt-claim">A useful schema opens a research question; a convincing paper shows that the new fields change what we can measure.</div><div className="pt-detail">Build the annotation, benchmark, downstream analysis, and reproducibility evidence as one chain.</div></Frame>;
const S51: Page = () => <Frame layout="split" section="REFERENCES" title="Papers to read next" sub="Start from the source before reusing a claim." source="Gong et al., 2026; Bian et al., 2024; He et al., 2024"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="Core paper">Gong et al., PingTactics, ACM TOMM 2026. DOI: 10.1145/3788868</TextBlock><TextBlock label="02" title="Related work">Bian et al., P²ANet, 2024; He et al., ViSTec, 2024; Tac-Simur, 2020.</TextBlock></div></Frame>;

const S52: Page = () => <Frame layout="statement" section="RESULTS · CASE STUDY" title="Authors’ observation: individual patterns differ" sub="Calderano’s Fig. 9 in context." source="Gong et al., 2026, Fig. 9; §5.5.1"><div className="pt-claim">Serve → Drop Shot and Drive → Drive are prominent in the reported Calderano quadrants.</div><div className="pt-detail">These shares identify replay candidates; player perspective and quadrant definitions still matter.</div></Frame>;
const S53: Page = () => <Frame layout="split" section="APPENDIX · MODEL" title="MS-TANet is built on TSM" sub="A naming and attribution check." source="Gong et al., 2026, §4.1; Liu et al., 2021"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="TANet baseline">The cited TAM paper builds TANet by adding the Temporal Adaptive Module to a 2D CNN.</TextBlock><TextBlock label="02" title="MS-TANet">PingTactics describes TSM as the base; the full expansion of MS-TANet is not stated.</TextBlock></div></Frame>;
const S54: Page = () => <Frame layout="index" section="APPENDIX · REPRODUCIBILITY" title="Model details still needed for reproduction" sub="A concrete checklist for our own paper." source="Gong et al., 2026, §4.1; Tables 3, 5–6"><div style={{maxWidth:1510}}><TextBlock label="01" title="Window length and sample allocation at each scale"/><TextBlock label="02" title="Feature fusion and attention placement"/><TextBlock label="03" title="Training schedule, weights, code, and random seeds"/></div></Frame>;
const S55: Page = () => <Frame layout="split" section="APPENDIX · PRIOR DATASETS" title="P²ANet is a stronger baseline than Table 2 suggests" sub="Compare annotation content, not only stored column names." source="Bian et al., 2024, §3; Gong et al., 2026, Table 2"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="P²ANet already records">Landing position, point outcomes, player identity, and stroke timestamps.</TextBlock><TextBlock label="02" title="PingTactics adds convenience">Explicit previous/next links and rally structure, with a tactical analysis example.</TextBlock></div></Frame>;
const S56: Page = () => <Frame layout="split" section="APPENDIX · PRIOR DATASETS" title="Scale and recency favor different datasets" sub="Choose the data for the research question." source="Bian et al., 2024; Gong et al., 2026"><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:96}}><TextBlock label="01" title="P²ANet">139,075 action clips across older matches; detection and finer labels.</TextBlock><TextBlock label="02" title="PingTactics">3,169 reported clips from 2023–2025; explicit rally links and outcomes.</TextBlock></div></Frame>;

export const notes: (string | undefined)[] = [
  "今天用 PingTactics 當例子，重點是從這篇學怎麼設計、驗證並發表自己的資料集。",
  "大家先看中間這一拍。如果只看到反手擰拉，你知道他是在搶攻，還是其實被對手壓著打嗎？光靠這個動作名稱，還不太夠。\n往前看，對手送來什麼球；往後看，對手怎麼接，這一分怎麼結束，意思就比較完整了。圖上的 null 是沒有合法的下一次回球，還要搭配得失分才能知道誰贏。\n［依序按右鍵。］第一個問題是「這一拍是什麼」，第二個是「這幾拍怎麼連起來」。這條鏈是教學例子，不是真實比賽紀錄。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§1，§3.2，§5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "先看 ViSTec 的想法。桌球很快，球拍又小，有時候連人都看不清楚。它就想：既然這一拍很模糊，能不能問問前一拍，提供一點線索？\n左邊是原文架構圖，不用追所有小方塊。先找出每次擊球，再用畫面猜技術；旁邊的圖則記錄不同技術通常怎麼接。每個點是一種技術，箭頭的權重代表接續關係。\n這張圖先從訓練資料的技術序列建立，訓練時還會調整。分類時把畫面分數和前一拍對應的轉移權重合起來，所以它不是寫死「上一拍是什麼，下一拍就一定是什麼」。\n來源：He et al., ViSTec (2024)，提供的 PDF pp. 1–4，Fig. 1、Eq. 7。https://doi.org/10.1609/aaai.v38i8.28692。原圖擷取自 Fig. 1，© 2024 AAAI，未改繪。",
  "前面看到，ViSTec 會用前一拍幫忙辨認眼前這拍。作者接著問：資料本身能不能把這些關係留下來？\nTTStroke-21 主要看單個動作，P²ANet 很適合找出影片裡密集或重疊的擊球。不過，如果想問『對手上一拍打了什麼、我怎麼回、最後誰得分』，光有單拍的類別還不夠。\n所以 PingTactics 把前一拍、下一拍和得分結果串到同一個回合裡。這樣就能開始研究球員怎麼互相回應，以及哪些動作組合常出現在得分或失分情境。這是作者建立資料集的核心動機；後面也要檢查，論文的實驗是否真的用上這些資訊。\n\n來源：Gong et al., PingTactics，§1–2，參考文獻 [3]、[27]。",
  "在進到資料之前，先看作者自己怎麼定位這篇論文。第一章結尾，作者說主要貢獻有三項。第一是資料集本身：細粒度的動作標註，加上前後拍、位置和得失分。第二是用目前很強的深度學習模型做實驗，證明這份資料能拿來做動作辨識。第三是象限式得分分析，用來看選手之間怎麼互動、怎麼得分。\n有一件事值得留意：MS-TANet 沒有被列成獨立的貢獻。它在 4.1 節提出，結論也有強調，但在作者的貢獻清單裡，它屬於「用模型驗證資料集」這一項。後面評論時，我們會回頭檢查這三項貢獻各自撐不撐得住。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§1、Abstract。DOI: https://doi.org/10.1145/3788868。",
  "這張是作者的總覽圖。我們先沿著它走一遍：從比賽影片開始，記下每一拍，再整理動作、時間、位置和結果。\n接著分兩條路。一條讓模型練習認動作；另一條把一拍接一拍的關係整理成表，看哪些攻防常常一起出現。後面會把這兩條路分開說。\n先記住一件事：這篇有做辨識實驗，也有分析戰術資料，但還沒有完整驗證「全自動辨識之後，給教練的建議到底準不準」。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 1，§1。DOI: https://doi.org/10.1145/3788868。",
  "作者把資料集放在辨識和戰術分析的中間。這個設計很值得學，但兩條實驗線還沒有接成一個全自動流程。",
  "資料裡有七位頂尖男單選手。作者用 2025 年 3 月 27 日的排名，挑出五位非中國選手，再加上樊振東和林詩棟。所以這是當時的取樣方式，不是現在的排名。\n影片至少要有 1080p、每秒 25 格，同一回合也不能一直換鏡頭。這樣比較容易看清楚、標得準。\n但大家可以想一下：如果改成社團練球的手機影片，或者換成不同程度的球員，模型還認不認得出來？這份實驗還沒有回答這些情況。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 1；§3.1。DOI: https://doi.org/10.1145/3788868。",
  "一筆資料可以想成一張「這一拍的小卡」。除了影片，還會記他打了什麼、什麼時候打、位置在哪裡，以及前後發生什麼事。\n論文把這些合在一起稱為 multimodal。這裡主要是影片加上多種標註，不是已經同時拿聲音、手環感測器和影片來做融合。\n另外也有回合編號、這是第幾拍、兩拍相隔多久。記住，資料有這些欄位，不代表每個辨識模型都把它們拿來當輸入。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 2；§3.2；§6。DOI: https://doi.org/10.1145/3788868。",
  "一筆資料若能清楚接回比賽、回合、前後拍和結果，日後就能回答更多問題。這是最值得借鏡的資料結構。",
  "這個流程很像先請電腦打草稿，再請懂桌球的人校稿。先切出回合，模型猜每次動作在哪裡，再用 CVAT 這個標註工具逐格修正。\n最後還要檢查：時間順序對不對？前後拍有沒有接錯？同一個回合的資訊有沒有互相矛盾？\n專家參與很有幫助，但我們還是會想知道：如果換另一組人來標，答案會不會很接近？這一段沒有提供完整的一致性數字，可以當成後續要追問的問題。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.2。DOI: https://doi.org/10.1145/3788868。",
  "想像你把同一場比賽的前一秒拿來練習，後一秒拿來考試，電腦可能早就認得背景和球員了，分數會太樂觀。\n所以作者用整場比賽來分：目標大約七成訓練、一成驗證、兩成測試，同一場的片段不會拆到不同組。\n不過，測試時還是同一批選手，只是換沒看過的比賽。因此這是在考「熟悉的球員打另一場」，還不是「完全陌生的球員也能認得準」。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§5：Split Protocol；§5.1。DOI: https://doi.org/10.1145/3788868。",
  "看結果前先問：什麼證據會讓我們相信這是一個好的資料集？我會分成兩邊。左邊是資料本身：選手和比賽涵蓋夠不夠、標註規則清不清楚、不同標註者是否一致、資料來源和切分能不能追查。右邊是研究用途：有沒有和強而相關的基準比較、換一場比賽表現是否穩定、這份資料新增的欄位是否真的支援一個舊資料做不了的分析。後面每張結果圖都可以拿這張當檢查表；單一模型準確率不能代表整個資料集的優劣。這是我們整理的評估框架，不是作者原文列出的六項標準。來源：Gong et al., PingTactics，§3–5；Bian et al., P²ANet，§3；導讀整理。",
  "這張是原文 Fig. 3，先看每個回合有幾拍。多數回合偏短，少數較長。回合長度不一，會影響後續時間建模與戰術序列分析。",
  "這張是原文 Fig. 5，不同動作持續時間差很多。發球明顯較長，其他動作常不到一秒；這是多尺度時間建模的背景。",
  "這兩張圖告訴我們動作很短、回合長度不一，所以作者想測多種時間尺度。要分清楚：這是設計動機，還不是多尺度一定有效的證明。",
  "這一排名字不用一次記住，可以把它們想成看影片的不同方法。有的隔一段抽幾個畫面，有的特別處理快速變化，有的用 Transformer 找畫面之間的關係。\nSlowFast 就很直覺，一條路慢慢看，一條路快速看；VideoMAE V2 則先用遮住部分影片、再學著補回資訊的方式做預訓練。\n但這不是只換一個零件的公平對照：骨幹大小、看幾格影片、預訓練都不同。所以後面比較的是整套設定的表現，不能把差距全部算在某個小技巧上。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.1；Table 3。DOI: https://doi.org/10.1145/3788868。",
  "先把指標想成考試規則。Top-1 就是只能交一個答案，看答對多少；Top-5 像是可以交五個候選，正解在裡面就算過關，所以自然比較寬鬆。\nmAP 則是看各類別的排序表現再平均。本文還用了 Top-1 mAP、Top-5 mAP 這些名稱，但細節沒有寫得很完整，我們先照原表讀，不把它們跟正確率混在一起。\n如果你是教練，願意自己從五個候選裡挑，Top-5 可能有用；如果要完全自動統計，第一個答案能不能答對就更直接了。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§5.1 Metrics；Table 4。DOI: https://doi.org/10.1145/3788868。",
  "這次直接看論文原表，不用在不同長條圖之間切來切去。先找 Top-1 的 ACC 欄，最高的是 VideoMAE V2，80.82%；MS-TANet 是 76.93%。\n再看右邊，Top-5 mAP 最高才是 MS-TANet，97.52%。所以問誰最好，要先說你在比哪一欄。原文結論有一句說 MS-TANet 的 Top-1 領先，跟表格不一致，這裡以表格為準。\n還有個小細節：97.52 和 ViViT 的 97.47 只差 0.05 個百分點。沒有多跑幾次的波動範圍，我們先別把這麼小的差距說得太滿。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 4；§5.1；§6。DOI: https://doi.org/10.1145/3788868。",
  "看原文表格，不同欄位的最高分屬於不同模型。VideoMAE V2 的 Top-1 ACC 是 80.82%，MS-TANet 的 Top-5 mAP 是 97.52%。",
  "「消融」聽起來有點硬，其實就是把零件拿掉或加回來，看看差在哪裡。\n先比第一列和最後一列：73.79 到 76.93，差 3.14 個百分點。這說明在這次實驗裡，完整版本比原本的 TSM 好。\n中間兩列原文用了加號，但表格和正文沒有把累加方式講得非常清楚。所以我們保留原表，不硬拆成「第一個零件貢獻多少，第二個再貢獻多少」。也還需要多次實驗，才能知道差距穩不穩。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 5；§5.2。DOI: https://doi.org/10.1145/3788868。",
  "完整 MS-TANet 比 TSM 高 3.14 個百分點。中間列的模組效果不能直接當成可加總的貢獻。",
  "這張是在問：同時看幾種時間範圍比較好？先沿著左邊從一種看到五種，再看分數。\n一到三種有進步，三種時 Top-1 ACC 是 76.93%，四個指標也都最高。但四種、五種就沒有更好。\n作者猜可能是資訊重複，或模型太記住訓練資料。我們目前能直接看到的是「這次三種最好」，還不能說原因一定是哪一個。換資料量或影片長度之後，最佳數量也可能變。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 6；§5.2。DOI: https://doi.org/10.1145/3788868。",
  "三種尺度在這次實驗最好；四、五種沒有繼續進步。作者提出資訊重複或過擬合的可能原因，但沒有拆開驗證。",
  "原文 Table 7 放大看三個具體錯誤：模糊、遮擋、近似動作。這三個案例讓我們提出下一步該補哪些資訊，但不能推算所有錯誤的比例。",
  "原文列了三種失敗情境：模糊、遮擋和相似動作。這些案例可以變成下一個資料收集或模型實驗的假說。",
  "前面模型回答的是「這一段影片打了什麼動作」。可是如果想幫助分析比賽，還會想問：對手怎麼回應？這一拍後來把局勢帶到哪裡？最後這一分怎麼結束？這就是作者把前後拍和結果連起來、做戰術分析的動機。要小心，現在最直接的用途是找出常見情境、挑值得回看的片段；要說哪種打法真的比較有效，還需要把使用次數、得分結果和不確定性一起評估。來源：Gong et al., PingTactics，§1、§4.2、§5.5。",
  "進入戰術分析前，先講清楚一件事：接下來所有矩陣、機率和熵，都是用人工標註的動作算出來的，不是模型的預測。\n上面這條是論文實際的做法：影片先經過半自動標註和專家校訂，拿到標籤後才去數矩陣。下面這條是大家可能以為的做法：讓模型看影片、自動給標籤、再算戰術，但論文沒有做這件事。\n這個差別很重要。MS-TANet 的 Top-1 還有大約兩成三會認錯，如果真的拿預測去算，Q1 到 Q4 的機率和熵會變多少，論文沒有回答。所以後面看到的結論，比較準確的說法是「這份標註資料呈現的模式」。之後用到論文資料的戰術頁，右上角都會有橘色標籤提醒這件事。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.2、§4.2、§5.4–5.5、Table 4。DOI: https://doi.org/10.1145/3788868。",
  "進入 Fig. 6 前，先把每個統計量跟要回答的問題配起來。四象限想把不同結果情境分開；有方向的配對計數看一拍後常接什麼；正規化讓不同組的分布能放在一起看；熵把分布集中或分散壓成一個數字。這套方法容易讀，也是小資料集可以先做的描述性起點。但它們本身不會告訴我們一種戰術是否提高得分率。這頁是我們根據作者方法整理的理由，論文沒有完整比較其他分析方法為何不適用。接著看 Fig. 6 時，也要注意原文分組標籤的疑點。來源：Gong et al., PingTactics，§4.2，Eq. 1–4；導讀整理。",
  "這頁只要帶走一個提醒：先看定義，再看 Q1 到 Q4，別急著背編號。\n原文 Fig. 6 用 score 和下一拍來分組，後面的個人案例又換了標記方式。一般分析把上面兩區說成成功情境，個人案例的文字卻用回合持續、回合結束來解釋，所以不能直接混著讀。\n等一下講 Hugo 的例子，我會直接說「Hugo 得分」或「Hugo 失分」，比較不會繞暈。真要重做分析，就要回去查 score 的編碼和繪圖程式，這裡先保留原圖讓大家對照。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 6；§5.4–5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "作者的意圖是把擊球關係依回合是否繼續、最後得失分分成四組；但 Fig. 6 有幾處會讓人讀錯。X、Y 有時配上一拍，有時配下一拍；Success 和 Fail 的字也不完全跟案例一致。後面我們都直接講得分或失分，避免只背象限編號。",
  "這張大表先別被嚇到。每一格其實只是在數：A 打了某個動作後，B 接某個動作，這種搭配出現幾次？\n發球接擺短，跟擺短接發球，順序不同，意思也不同。公式就是符合這個搭配時加一，最後把次數加起來。\n這裡的四個區塊不是球桌左前、右前那種位置區域，而是依動作方向和結果分組。另外，這張表主要看相鄰兩拍；想研究完整三拍戰術，還要另外把更長的路徑串起來。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.2，Eq. 1；Fig. 7。DOI: https://doi.org/10.1145/3788868。",
  "每個格子是在數一個有方向的相鄰兩拍組合。數量高不等於這個打法有效，也不等於勝率高。",
  "原圖裡顏色比較明顯的格子，就是常見的搭配。作者指出，Q1、Q2 常見的是發球接擺短；Q3、Q4 則是反手動作互相接續的配對。\n但「常見」不一定就是「最好」。可能大家本來就常用，也可能跟對手和球員風格有關。像 0.206 這個數字，不能直接念成這套戰術有 20.6% 勝率。\n空白或零的格子也一樣，有些是規則上不會發生，有些只是這批資料剛好沒拍到。樣本少時要特別小心。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 8；§5.4。DOI: https://doi.org/10.1145/3788868。",
  "原文觀察到不同象限的常見配對。但這些數值是頻率占比，不能當作選某個打法的成功機率。",
  "熵可以先想成「選擇有多分散」。如果每次幾乎都用同一兩種搭配，熵比較低；各種搭配都常用，熵就比較高。\n這四個數字來自正文，原文沒有對應圖表，所以這裡才補一張長條圖，幫大家看出差距。Q1、Q2 比較集中，Q3、Q4 比較分散；分組意思仍要連著上一頁的提醒一起看。\n但是分散不代表強，亂打也可能很分散；集中也不代表弱，拿手招式可能就是有效。這個數字是在描述分布，不是在幫球員打分數。原文沒有說清楚 log 的底數，所以這裡也沒有擅自加上 bits 單位。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Eq. 4；§5.4。DOI: https://doi.org/10.1145/3788868。",
  "現在縮小範圍，只看 Hugo Calderano。這些案例來自測試集，作者沒有把同一場拿去訓練。\n我們先認清楚誰打、誰接，再看哪些格子比較常見。像發球接擺短，以及攻球接攻球，都可以提醒我們回去看這些比賽片段。\n數字仍然是這些分組裡的占比，不是換成這種打法就會贏的機率。看圖時也別只盯著橫軸，象限一換，發起和回應的選手可能就換了。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 9；§5.5.1。DOI: https://doi.org/10.1145/3788868。",
  "Fig. 9 顯示 Hugo Calderano 的個人配對分布。作者觀察到發球接擺短與攻球互接等常見情境。這些可以變成回看影片的清單，但不能直接當成戰術勝率。",
  "這頁再往前一步，專門看怎麼結束一分。作者說，Hugo 得分的終局動作裡，Backhand Flip 占 0.25；跟他失分相關的對手動作裡，Drive 占 0.334。\n這很適合拿來找看片方向：他的反手搶攻通常出現在什麼情境？被對手攻球得分時，站位或來球品質有沒有共通點？\n但不能說「反手擰拉勝率是 25%」。我們現在只看得分或失分那一堆例子，還沒把所有嘗試都算進去。原圖標籤和部分正文也還有需要核對的地方，所以先抓這兩個能對照的值，不拿來排完整的勝率排行榜。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Figs. 9–10；§5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "Hugo 案例給教練一份值得回看的片段清單，但 0.250 和 0.334 是終局樣本裡的占比，不是那個動作的勝率。",
  "這裡先用作者自己的角度收束：第一，資料集把前後拍與回合結果連成關係標註；第二，作者用多種模型建立辨識基準；第三，用矩陣展示可以從資料描述球員互動。這些是作者宣稱和展示的層次。下一段再談我們認為還需要哪些驗證。",
  "前面看完作者做了什麼，接下來我們換個角度：這些證據，真的有回答一開始想解決的問題嗎？先看位置。\n摘要和研究特色都強調位置資訊。可是翻到標註方法，只說是擊球當下所在的球台區域。我們不知道到底切成幾區、邊界在哪裡，別人就不容易照著同一套規則重做。\n更關鍵的是，後面的模型比較沒有展示把位置標註餵進去，也沒有比較加了位置會差多少；戰術矩陣同樣沒有按位置分開。這不是說位置一定沒用，而是這篇還沒有用實驗說明它的價值。\n想像同樣叫 Drive，站得很近和已經退到遠台，可能完全是不同情境。很自然的下一步，就是補清楚分區，再比較有沒有位置資訊時，判斷會不會改變。這裡說的是「位置標註沒有被明確使用」，不是說影片裡完全沒有位置線索。\n來源：Gong et al., PingTactics，摘要、§1、§3.2（Player Positions）、§4.1–4.2、§5。https://doi.org/10.1145/3788868。評論依提供的論文正文，未另行驗證資料檔或程式。",
  "這張圖我會分兩條讀。上面是：片段的邊界已經標好，模型負責回答「這段是什麼動作」。下面是：拿資料集標好的動作和前後關係，去數出戰術矩陣。\n所以它還沒有完整示範：丟進一段連續轉播，電腦自己找出每次擊球、判斷類別，再把預測結果接成戰術分析。標註流程雖然有模型先猜邊界，但那是製作資料時的輔助，不能當成已經做了時間定位的測試。\n戰術部分按資料集的標籤和關係做統計，正文沒有交代拿哪個分類器的測試預測來重建矩陣，也沒有給人工標籤和預測標籤的比較。因此目前不能把那張戰術圖當作模型全自動產出的效果。\n這個差別為什麼重要？假設模型常把兩種動作搞混，某個原本很少的配對就可能被算得很多。要補這一段，除了分類分數，也要看最後的矩陣、模式排序和解讀到底改變多少。\n來源：Gong et al., PingTactics，Fig. 1、§1 架構說明、§3.2 標註流程、§4.2、§5.1、§5.4–5.5。https://doi.org/10.1145/3788868。兩條流程為依文中評估整理的示意；正文未展示預測標籤驅動的端到端驗證。",
  "這一頁先請大家看原表的 Top-1 ACC。MS-TANet 是 76.93，MoViNet 是 76.17，相減只差 0.76 個百分點。表裡確實前者比較高，但我們還想知道，換個隨機種子再訓練，名次會不會交換？\n作者沒有報告多次訓練的結果、標準差、信賴區間或顯著性檢定。我們能說的是「沒有報告」，不能直接斷定作者只跑了一次；也不能反過來說兩個模型一定沒有差別。\n用一個假設例子感受一下：如果測試集有 630 筆，1 個百分點約是 6.3 筆，這個差距約是 4.8 筆，也就是大約五筆的淨差。這不是實際答對筆數，因為論文的 20% 是按比賽數切，不是按片段數切，不能直接把 3,169 乘以 20% 當成測試樣本數。\n而且兩個模型多答對五筆，不代表只有五筆預測不同；它們可能各自在不同題目上答錯。要檢驗差異，得拿到同一批片段的成對預測，並考慮同一回合、同一場的資料彼此相關。可以補多個種子的平均與波動，再按比賽分組做成對重抽樣，估計差值的區間。\n來源：Gong et al., PingTactics，Table 4、§3.3、§5 Train–Validation–Test Split Protocol。https://doi.org/10.1145/3788868。導讀計算：76.93−76.17＝0.76 個百分點；假設 n＝630 時，630×0.01＝6.3、630×0.0076＝4.788。原文未報告此處假設的測試片段數；檢定與重抽樣為後續研究建議。",
  "再一點，戰術通常不只是在看這一拍接什麼。像發球、對方擺短、自己第三拍進攻，前面的安排可能就是為了創造最後那次機會。\n但原文的矩陣每一格，只記一個相鄰動作配對。圖上框起來的擺短接攻球，不管前面是什麼開局，在這個配對統計裡都會被合在一起。同一串動作名稱，也沒有再分落點、旋轉、球員站位，或現在是不是局點。分組有得失分結果，但「這一分最後誰贏」和「當下比分壓力」是不同資訊。\n這裡有個用詞要小心：只數兩拍，還不等於作者正式假設一階馬可夫。那個假設要說的是，知道目前狀態以後，更早的歷史就不影響下一步。本文沒有檢驗這件事，而且 Eq. 3 是全部配對一起正規化，不是每一列加起來等於一的條件轉移矩陣。\n所以比較準確的評論是：它把戰術壓成兩拍配對，保留的脈絡太有限。資料鏈本身可以接得更長，接下來可以真的比較三拍、五拍，或加上位置和比分條件，看看分析會不會改變。旋轉和心理動量未標註，也是作者在結論承認的限制。\n來源：Gong et al., PingTactics，§3.2、§4.2 Eqs. 1–3、§6。https://doi.org/10.1145/3788868。三拍鏈為教學示意；條件獨立的辨析與後續比較為導讀評論。",
  "最後一點，回到戰術分析本身：這種評估方法常見嗎？好不好？\n先說常見的部分。把擊球串成轉移矩陣，在球拍運動研究裡其實很常見，桌球、網球都有人用。所以方向本身沒有問題。\n問題在於本文只做到第一層，也就是描述：次數、機率和熵。往下幾層都沒有做：沒有報告「打了這個轉換之後得分的比例」，沒有信賴區間，沒有用沒看過的回合驗證，也沒有模擬或請教練評估。\n特別是熵，它只告訴我們選擇分不分散，不會告訴我們打得好不好。要談效益，一定要跟得分結果連起來。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026), DOI: https://doi.org/10.1145/3788868，§4.2、§5.4–5.5；Pfeiffer, Zhang & Hohmann (2010), A Markov chain model of elite table tennis competition；Wenninger & Lames (2016), Performance analysis in table tennis – stochastic simulation by numerical derivation, IJCSS 15(1), DOI: https://doi.org/10.1515/ijcss-2016-0002。",
  "那其他研究怎麼評估？這張表依目的整理。\n最經典的是三段指標法：把一分拆成發搶、接搶、相持三段，算每段的得分率和使用率，國內外很多桌球研究、甚至國家隊備戰都用這套。之後也延伸出四段法，和把頻率跟得分率合起來的戰術效益模型。\n第二類是馬可夫鏈模擬：用轉移機率模擬比賽，再問「多用一點這個戰術，勝率會變多少」，而且會先檢查模擬的結果跟真實比賽對不對得上。Tac-Simur 更進一步，用二階模型模擬，再找專家評估系統有沒有用。\n第三類是預測型的基準，例如羽球的 ShuttleNet，在沒看過的回合預測下一拍，用交叉熵和誤差來評分。足球的 VAEP 則替每個動作算出它讓得分機率增加或減少多少。\n對 PingTactics 來說，最直接的補強是：報告每種轉換的得分率與信賴區間，再在測試集做下一拍預測。\n\n來源：Wu et al. (1988) 三段指標法，見 BMC Sports Sci Med Rehabil 文獻回顧 https://doi.org/10.1186/s13102-021-00283-3；前六板戰術效益模型 https://pmc.ncbi.nlm.nih.gov/articles/PMC9741712；Pfeiffer et al. (2010)；Wang et al., Tac-Simur, IEEE TVCG 26(1), 2020, DOI: https://doi.org/10.1109/TVCG.2019.2934630；Wang et al., ShuttleNet, AAAI 2022, DOI: https://doi.org/10.1609/aaai.v36i4.20341；Decroos et al., VAEP, KDD 2019, https://arxiv.org/abs/1802.07127。",
  "所以哪個比較好？要先問拿來做什麼。想訓練或比較辨識模型、做時間定位，選 P²ANet，量大、類別細、品質有數字。想研究戰術序列或分析特定選手，PingTactics 的結構比較順手。\n最後留一個可以做的專題：P²ANet 本身就有時間、落點和得失分，把它串成回合，就能用大四十倍的資料，重跑 PingTactics 的象限分析，看看那些戰術結論還站不站得住。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），§3–4；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3–5；導讀整理。",
  "如果我們要做自己的資料集，第一步不是一直收影片，而是先寫清楚：舊資料回答不了什麼？新增哪個欄位後，哪個任務才可能被研究？",
  "標註規範要能讓別人照做。尤其位置怎麼分區、不同標註者是否一致、修改過哪些邊界，都需要清楚紀錄。",
  "假設論文宣稱能跨球員使用，就要真的做沒看過的球員測試。若宣稱能支援戰術，就要檢驗模型預測的標籤畫出的戰術結果。",
  "資料集論文要讓讀者看到新欄位真的有用。除了基準分數，最好展示一個舊資料做不了的下游分析，並用結果或專家檢驗。",
  "寫作時把三件事分清楚：實際觀察、可能解釋、已經驗證的效果。樣本、分母、切分方式、失敗案例都要報清楚。",
  "今天最想帶走的是：好資料結構能開啟研究問題，但要發成有說服力的資料集論文，得把標註、基準、下游驗證和可重現性接成同一條證據鏈。",
  "附錄留一個命名問題供提問：MS-TANet 原文說以 TSM 為基礎；基線 TANet 則源自 TAM 論文。不能因名字相近就說兩者是同一架構。",
  "如果要重做作者模型，我們還需要尺度視窗長度、八段怎麼分配、特徵怎麼融合、注意力放在哪，以及訓練設定。寫自己的資料集論文時，這些也要給別人查得到。",
  "P²ANet 原文也記錄落點、得失分、球員和時間戳。PingTactics 比較實用的新增，是把前後拍和回合結構明確存成欄位，再做戰術分析。",
  "P²ANet 約十三萬九千個片段，PingTactics 報告三千一百多個；前者量與偵測任務有優勢，後者資料較新且回合關係現成可用。選哪個要看自己的研究問題。",
  "最後列出主要來源。PingTactics 是本次個案；P²ANet 幫助比較資料規模、標註和偵測任務；ViSTec 說明前一拍的脈絡如何用於辨識。戰術效益評估的延伸研究在前面已介紹，正式引用時要再核對原文與版本。",
];
export const meta: SlideMeta = { title: "PingTactics | Dataset design, evidence, and tactical analysis", createdAt: "2026-12-16T07:35:38.244Z" };
export default [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, DatasetTest, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, WhyTactics, S26, WhyStats, S27, S28, S29, S30, S31, S32, S33, S34, S52, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S53, S54, S55, S56, S51] satisfies Page[];
