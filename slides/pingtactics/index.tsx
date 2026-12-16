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
`;
function Footer({source}:{source:string}) {
  const {current,total}=useSlidePageNumber();
  return <footer className="pt-footer"><span>{source}</span><span>{String(current).padStart(2,'0')} / {total}</span></footer>;
}
function Frame({section,title,sub,source,children,layout}:{section:string;title:ReactNode;sub?:string;source:string;children:ReactNode;layout:string}) {
  return <section className="pt-slide" data-layout={layout}><style>{editorialStyles}</style><header><div className="pt-kicker">{section}</div><h1 className="pt-title">{title}</h1>{sub&&<p className="pt-sub">{sub}</p>}</header><div className="pt-content">{children}</div><Footer source={source}/></section>;
}
function TextBlock({label,title,children,width}:{label?:string;title:string;children?:ReactNode;width?:number}) {
  return <div className="pt-text" style={width?{flex:'none',width}:undefined}>{label&&<div className="pt-label">{label}</div>}<h2>{title}</h2><div className="pt-copy">{children}</div></div>;
}
function Callout({children}:{children:ReactNode}) {return <div className="pt-note">{children}</div>}
function Fig({src,alt,h=470}:{src:string;alt:string;h?:number}) {return <img className="pt-fig" src={src} alt={alt} style={{height:h}}/>}
function Metric({value,label,detail}:{value:string;label:string;detail?:string}) {return <div style={{flex:1,borderTop:`1px solid ${line}`,paddingTop:24}}><div style={{fontSize:100,fontWeight:500,color:teal,letterSpacing:-4,fontVariantNumeric:'tabular-nums'}}>{value}</div><div style={{fontSize:32,marginTop:16}}>{label}</div>{detail&&<div style={{fontSize:26,color:muted,marginTop:16,lineHeight:1.6}}>{detail}</div>}</div>}
function Bar({label,value,max=100,accent=false,unit='%'}:{label:string;value:number;max?:number;accent?:boolean;unit?:string}) {return <div style={{display:'grid',gridTemplateColumns:'100px 1fr 132px',alignItems:'center',gap:32,marginBottom:28,fontSize:30}}><span>{label}</span><div style={{height:24,background:pale}}><div style={{height:'100%',width:`${value/max*100}%`,background:accent?teal:'#858e91',transition:'width 240ms ease-out'}}/></div><strong style={{textAlign:'right',color:accent?teal:ink,fontWeight:500}}>{value.toFixed(2)}{unit}</strong></div>}
function Button({children,active,onClick}:{children:ReactNode;active?:boolean;onClick:()=>void}) {return <button className="pt-button" type="button" aria-pressed={active} onKeyDown={e=>e.stopPropagation()} onClick={e=>{e.stopPropagation();onClick()}}>{children}</button>}
function Node({actor,action,terminal=false}:{actor:string;action:string;terminal?:boolean}) {return <div className="pt-node" data-terminal={terminal}><div className="pt-node-label">{actor}</div><div className="pt-node-action">{action}</div></div>}
function Arrow(){return <div style={{fontSize:40,color:teal,alignSelf:'center'}}>→</div>}
function TimingDemo(){const [scale,setScale]=useState(1);return <div><div style={{display:'flex',gap:18,marginBottom:38}}><Button active={scale===1} onClick={()=>setScale(1)}>單一尺度</Button><Button active={scale===3} onClick={()=>setScale(3)}>三種尺度</Button></div><svg width="1640" height="360" viewBox="0 0 1640 360" role="img" aria-label="多尺度時間視窗概念示意；非作者公布的實作參數"><line x1="120" y1="300" x2="1520" y2="300" stroke={muted} strokeWidth="3"/><text x="130" y="345" fontSize="27" fill={muted}>準備</text><text x="750" y="345" fontSize="27" fill={muted}>擊球</text><text x="1430" y="345" fontSize="27" fill={muted}>收拍</text><rect x="650" y="65" width="270" height="60" fill="#087f82" rx="0"/><text x="690" y="105" fontSize="28" fill="white">局部細節</text>{scale===3&&<><rect x="430" y="145" width="700" height="60" fill="#758b8c" rx="0"/><text x="655" y="185" fontSize="28" fill="white">動作演化</text><rect x="160" y="225" width="1330" height="50" fill="#e0e6e5" rx="0"/><text x="650" y="261" fontSize="28" fill={ink}>完整時間脈絡</text></>}<line x1="790" x2="790" y1="25" y2="300" stroke={ink} strokeWidth="3" strokeDasharray="8 8"/></svg><Callout>不同時間範圍，補足快速擊球與完整動作的資訊</Callout></div>}
function ProbabilityDemo(){const [mode,setMode]=useState<'joint'|'conditional'>('joint');return <div><div style={{display:'flex',gap:18,marginBottom:32}}><Button active={mode==='joint'} onClick={()=>setMode('joint')}>全體正規化：論文 Eq. 3</Button><Button active={mode==='conditional'} onClick={()=>setMode('conditional')}>列正規化：條件機率示例</Button></div><div style={row}><div style={{flex:1}}><div style={{fontSize:29,color:muted,marginBottom:28}}>教學用計數：共 100 次轉移</div><table style={{width:'100%',borderCollapse:'collapse',fontSize:34,textAlign:'center'}}><thead><tr><th style={{padding:22}}>A → B</th><th>Drop Shot</th><th>Drive</th></tr></thead><tbody><tr style={{background:pale}}><th style={{padding:28}}>Serve</th><td>20</td><td>10</td></tr><tr><th style={{padding:28}}>Drive</th><td>30</td><td>40</td></tr></tbody></table></div><div style={{flex:1,padding:'16px 0 0 64px',borderTop:`1px solid ${line}`}}><div style={{fontSize:30}}>Serve → Drop Shot</div><div style={{fontSize:82,fontWeight:800,color:teal,margin:'28px 0'}}>{mode==='joint'?'20 / 100 = 20%':'20 / 30 ≈ 66.7%'}</div><div style={{fontSize:32,lineHeight:1.6}}>{mode==='joint'?'占所有轉移的比例':'已知 A 發球時，B 擺短的比例'}</div></div></div><div style={{marginTop:34,fontSize:31,color:orange}}>兩者都不是「使用這套戰術的勝率」</div></div>}
function FailureDemo(){const [show,setShow]=useState(false);return <div><Fig src={failures} alt="Table 7：三個失敗案例，含真值、預測與失敗原因" h={430}/><div style={{display:'flex',gap:28,alignItems:'center',marginTop:25}}><Button active={show} onClick={()=>setShow(!show)}>{show?'收起討論':'討論：應優先增加哪種資訊？'}</Button>{show&&<span style={{fontSize:30,color:teal}}>更清楚的時間脈絡、拍面／姿態、遮擋處理</span>}</div></div>}

const Cover: Page = () => <Frame layout="Cover" section="PAPER SEMINAR" title="PingTactics" sub="A Multimodal Dataset for Table Tennis Action Recognition and Tactical Analysis" source="p. 1；Table 7"><div style={{...row,alignItems:'center',height:580}}><div style={{flex:1.4}}><h2 style={{fontSize:76,lineHeight:1.3,margin:'0 0 32px'}}>從辨識一拍動作<br/>到理解一段戰術</h2><p style={{fontSize:30,color:muted,lineHeight:1.7}}>Lejun Gong · Ziyi Wei · Li Tian<br/>Jie Deng · Guozi Sun<br/>南京郵電大學　ACM TOMM 2026</p><div style={{fontSize:25,color:teal,marginTop:35}}>論文導讀與批判性討論</div></div><div style={{width:500,height:600,boxSizing:'border-box'}}><img src={matchFrame} alt="論文 Table 7 的職業桌球轉播畫面" style={{width:'100%',height:'100%',objectFit:'contain'}}/></div></div></Frame>;

const Question: Page = () => <Frame layout="Question" section="01 研究問題" title="同一個動作，為何可能有不同戰術意義？" sub="關鍵在於它之前與之後發生了什麼" source="§1，§3.2，§5.5.2"><div style={{...row,alignItems:'center',marginTop:45}}><Node actor="對手前一拍" action="Serve"/><Arrow/><Node actor="我的動作" action="Backhand Flip"/><Arrow/><Node actor="對手下一拍" action="Drive / null"/></div><div style={{marginTop:65}}><Steps><Step><Callout>動作辨識：這一拍是什麼？</Callout></Step><Step><div style={{marginTop:25}}><Callout>戰術分析：如何接續，以及回合如何結束？</Callout></div></Step></Steps></div></Frame>;

const Roadmap: Page = () => <Frame layout="Roadmap" section="01 研究問題" title={<>四個層次，<br/>讀懂這篇論文</>} sub="資料 → 表徵 → 實驗 → 戰術解讀" source="§1–6"><div style={{...row,marginTop:50}}><TextBlock label="01 / 約 12 分鐘" title="資料如何連起來">影片、動作、位置<br/>前後拍與得失分</TextBlock><TextBlock label="02 / 約 8 分鐘" title="模型如何看時間">多尺度取樣<br/>自適應注意力</TextBlock><TextBlock label="03 / 約 10 分鐘" title="結果支持什麼">比較、消融<br/>錯誤與評估邊界</TextBlock><TextBlock label="04 / 約 15 分鐘" title="戰術如何解讀">轉移矩陣、機率<br/>案例與研究限制</TextBlock></div><div style={{marginTop:50}}><Callout>核心問題：辨識表現，能走多遠到戰術建議？</Callout></div></Frame>;

const ViSTecConcept: Page = () => <Frame layout="ViSTecConcept" section="01 研究背景 / ViSTec" title="ViSTec：畫面看不清楚，就讓前一拍幫忙" sub="He et al., AAAI 2024：視覺線索＋技術之間的轉移關係" source="ViSTec，Fig. 1；Stroke Classification with Contextual Knowledge，Eq. 7"><div style={row}><div style={{flex:1.5}}><Fig src={vistecFramework} alt="ViSTec 原文 Fig. 1：擊球切分、分類及技術轉移圖" h={530}/></div><div style={{flex:1,...col}}><TextBlock title="先找出每次擊球">從轉播影片定位擊球時刻<br/>再辨認用了哪一種技術</TextBlock><TextBlock title="用前一拍補線索">圖的節點＝技術類別<br/>箭頭權重＝技術接續關係</TextBlock><Callout>畫面判斷＋轉移圖的提示<br/>一起決定這一拍的類別</Callout></div></div></Frame>;

const ViSTecBridge: Page = () => <Frame layout="ViSTecBridge" section="01 研究背景 / 研究定位" title="從「用前後文辨識」，到「把前後文記進資料」" sub="PingTactics 在 §2.1 引用 ViSTec；兩者都關心連續擊球的關係" source="ViSTec，Introduction、Data Descriptions、Eq. 7；PingTactics，§2.1、§3.2、§4.1"><div style={{...row,marginTop:15}}><TextBlock label="ViSTec / 辨識方法" title="前一拍 → 幫助判斷這一拍">影片特徵＋技術轉移圖<br/>輸出技術序列，再分析戰術</TextBlock><TextBlock label="PingTactics / 資料與評估" title="前一拍 ↔ 這一拍 ↔ 下一拍">加上時間、位置與得失分<br/>支援辨識基準與戰術統計</TextBlock></div><div style={{display:'flex',alignItems:'center',gap:28,marginTop:45}}><Node actor="我方第 1 拍" action="Serve 發球"/><Arrow/><Node actor="對手第 2 拍" action="Short 短球"/><Arrow/><Node actor="我方第 3 拍" action="Topspin 上旋"/><div style={{fontSize:28,color:muted,flex:1,lineHeight:1.5}}>三拍連著看，<br/>才看得出攻防安排</div></div><p style={{fontSize:25,color:muted,marginTop:30}}>三拍示意沿用 ViSTec 用語；PingTactics 的 MS-TANet 以 TSM 為基底，未直接沿用 ViSTec 架構</p></Frame>;

const WhyDataset: Page = () => <Frame layout="WhyDataset" section="01 研究背景 / 資料集動機" title="為什麼還需要 PingTactics？" sub="從辨識單拍，走向研究連續擊球與得分結果" source="PingTactics，§1–2；TTStroke-21 [27]；P²ANet [3]"><div style={{display:'grid',gridTemplateColumns:'1fr 80px 1.15fr',gap:48,alignItems:'start'}}><div><TextBlock label="既有資料集" title="各自解決了辨識問題">TTStroke-21：聚焦單個動作<br/>P²ANet：擅長偵測密集與重疊動作</TextBlock><div style={{marginTop:52}}><Callout>但單看動作類別，還難回答「這一拍在整場攻防中有什麼意義？」</Callout></div></div><Arrow/><div><TextBlock label="PingTactics 的補充" title="把一拍放回回合裡">同一筆紀錄保留前一拍、下一拍與得分結果<br/>讓研究者追查球員如何互相回應</TextBlock><div style={{display:'flex',gap:30,alignItems:'center',marginTop:56}}><Node actor="前一拍" action="prev"/><Arrow/><Node actor="這一拍" action="action"/><Arrow/><Node actor="下一拍／結果" action="next + score"/></div></div></div></Frame>;

const Overview: Page = () => <Frame layout="Overview" section="01 研究問題" title={<>資料集是連結<br/>辨識與戰術分析<br/>的中心</>} sub="論文完整框架" source="Fig. 1，§1"><Fig src={framework} alt="Fig. 1：資料建立、分布分析、動作辨識與戰術分析" h={570}/></Frame>;

const Cohort: Page = () => <Frame layout="Cohort" section="02 資料集" title="七位頂尖男單選手，跨比賽取樣" sub="2023–2025 年 ITTF、WTT 與奧運官方轉播" source="Table 1；§3.1"><div style={row}><Metric value="7" label="研究選手" detail="5 位非中國選手＋2 位中國選手"/><Metric value="≥1080p" label="原生解析度" detail="穩定的單目主轉播視角"/><Metric value="≥25" label="影格／秒" detail="保留連續回合，排除中途換鏡"/></div><div style={{marginTop:55,...row}}><TextBlock title="國際對手組">張本智和、Hugo Calderano、Félix Lebrun<br/>Truls Möregårdh、Patrick Franziska</TextBlock><TextBlock title="中國參照選手">樊振東、林詩棟<br/>所有實驗納入統一七人資料</TextBlock></div></Frame>;

const Schema: Page = () => <Frame layout="Schema" section="02 資料集" title="一筆動作紀錄，不只有類別標籤" sub="時間、位置、關係與結果共同描述一拍" source="Fig. 2；§3.2；§6"><div style={row}><div style={{flex:1.1}}><Fig src={annotation} alt="Fig. 2：標註階層" h={340}/><Callout>multimodal：影片結合多種結構化標註</Callout></div><div style={{...col,flex:1}}><TextBlock title="動作與位置">action、接觸球時的區域</TextBlock><TextBlock title="時間與關係">起訖時間、rally ID、stroke index<br/>prev / next、拍間間隔</TextBlock><TextBlock title="結果">continuation / terminal win / terminal loss</TextBlock></div></div></Frame>;

const Chain: Page = () => <Frame layout="Chain" section="02 資料集" title="以雙向連結還原完整回合" sub="每個動作繼承同一個 rally ID，並保留前後關係" source="§3.1–3.2；§5.5.2"><div style={{display:'flex',gap:22,alignItems:'center',marginTop:45}}><Node actor="A · 第 1 拍" action="Serve"/><Arrow/><Node actor="B · 第 2 拍" action="Drop Shot"/><Arrow/><Node actor="A · 第 3 拍" action="Drive"/><Arrow/><Node actor="B · 終局" action="null" terminal/></div><div style={{marginTop:55}}><Steps><Step><Callout>next：追蹤對手回應與後續終局</Callout></Step><Step><div style={{marginTop:24}}><Callout>prev：回看來球脈絡；支援邊界修改後的完整性檢查</Callout></div></Step></Steps></div></Frame>;

const Annotation: Page = () => <Frame layout="Annotation" section="02 資料集" title="機器先提案，專家再修正" sub="品質同時取決於動作語意與時間鏈的一致性" source="§3.2"><Steps><Step><div className="pt-process-stage"><TextBlock label="01" title="切分回合">保留連續比賽片段</TextBlock><TextBlock label="02" title="模型預標註">粗略邊界與候選標籤</TextBlock></div></Step><Step><div className="pt-process-stage"><TextBlock label="03" title="CVAT 人工修訂">球員、裁判與教練參與規範</TextBlock><TextBlock label="04" title="連結與驗證">時間單調、鏈完整、屬性一致</TextBlock></div></Step></Steps></Frame>;

const Distribution: Page = () => <Frame layout="Distribution" section="02 資料集" title="短而密集的動作，要求精細時間建模" sub="論文報告 3,169 個標註動作片段；解讀時需核對統計口徑" source="§3.3；Figs. 3、5"><div style={row}><div style={{flex:1}}><Fig src={density} alt="Fig. 3：每回合動作數分布" h={360}/><Callout>多數回合約 2–7 拍</Callout></div><div style={{flex:1}}><Fig src={duration} alt="Fig. 5：不同動作時長分布" h={360}/><Callout>發球較長；其他類別平均低於 0.54 秒</Callout></div></div><p style={{fontSize:27,color:muted,marginTop:32}}>Backhand Flip 平均 0.385 秒　／　Serve 平均 1.335 秒</p></Frame>;

const Taxonomy: Page = () => <Frame layout="Taxonomy" section="02 資料集" title="八種主要動作，另加終局符號 null" sub="英文類別保留，中文作為導讀用語" source="§3.2–3.3；§4.2"><div style={{...row,gap:28}}><TextBlock title="發球與控制">Serve　發球<br/>Control　控制球<br/>Drop Shot　短球／擺短<br/>Long Push　長搓</TextBlock><TextBlock title="進攻類型">Drive　攻球<br/>Step-around Drive　側身攻球<br/>Flip　挑打<br/>Backhand Flip　反手擰拉／挑打</TextBlock><div style={{flex:0.9,...col}}><TextBlock title="null">無合法後續回球<br/>用於終局關係</TextBlock><Callout>類別不均衡，近似動作也易混淆</Callout></div></div></Frame>;

const Split: Page = () => <Frame layout="Split" section="03 方法與實驗" title="整場比賽切分，避免相鄰影格洩漏" sub="player-aware、match-level；評估同一批選手的未見比賽" source="§5：Split Protocol；§5.1"><div style={{display:'grid',gridTemplateColumns:'7fr 1fr 2fr',height:180,margin:'45px 0 50px',gap:8}}><div style={{flex:7,background:teal,color:'white',padding:30,fontSize:38}}>Train<br/><strong style={{fontSize:70}}>70%</strong></div><div style={{minWidth:0,background:'#e3e6e5',padding:'30px 16px',fontSize:30}}>Val<br/><strong style={{fontSize:50}}>10%</strong></div><div style={{flex:2.5,background:'#bfc8c8',padding:30,fontSize:34}}>Test<br/><strong style={{fontSize:65}}>20%</strong></div></div><div style={row}><TextBlock title="切分單位：match">回合與影格繼承比賽分組<br/>比例是全體比賽數的目標值</TextBlock><TextBlock title="泛化範圍：intra-player">已見選手、未見比賽<br/>未測 leave-one-player-out</TextBlock></div></Frame>;

const Baselines: Page = () => <Frame layout="Baselines" section="03 方法與實驗" title="基準模型以不同方式處理時間" sub="架構、預訓練與輸入設定並不完全相同" source="§4.1；Table 3"><div style={row}><TextBlock label="CNN / 時間模組" title="TSN、TSM、TANet">稀疏片段整合<br/>時間通道位移<br/>時間適應與注意</TextBlock><TextBlock label="多路徑 / 輕量化" title="SlowFast、MoViNet">快慢兩個時間路徑<br/>高效率影片建模</TextBlock><TextBlock label="TRANSFORMER" title="ViViT、VideoMAE V2">時空 token 關聯<br/>遮罩影片預訓練</TextBlock></div><div style={{marginTop:50}}><Callout>比較的是完整模型設定，不是只有單一時間模組</Callout></div></Frame>;

const Model: Page = () => <Frame layout="Model" section="03 方法與實驗" title="MS-TANet：在 TSM 上補足時間尺度與重要性" sub="兩個模組分別回答「看多長」與「看哪裡」" source="§4.1；Table 3"><div style={{...row,alignItems:'center',marginTop:35}}><Node actor="輸入" action="Video clip"/><Arrow/><TextBlock label="模組 1" title="多尺度時間取樣">局部變化<br/>全域時間脈絡</TextBlock><Arrow/><TextBlock label="模組 2" title="自適應注意力">加權重要片段<br/>抑制冗餘資訊</TextBlock><Arrow/><Node actor="輸出" action="Action label"/></div><div style={{marginTop:60}}><Callout>基底：TSM + ResNet50-D；示意圖依方法文字重繪</Callout></div></Frame>;

const Scales: Page = () => <Frame layout="Scales" section="03 方法與實驗" title="互動：單一時間視窗會漏掉什麼？" sub="點擊切換取樣範圍；圖為概念示意" source="§4.1；Table 6；教學重繪"><TimingDemo/></Frame>;

const Metrics: Page = () => <Frame layout="Metrics" section="03 方法與實驗" title="先辨認指標，才能辨認「最佳模型」" sub="分類正確率與排序／類別表現回答不同問題" source="§5.1 Metrics；Table 4"><div style={row}><TextBlock title="Top-1 ACC">最高分預測是否正確<br/><strong style={{color:teal}}>單一答案的正確率</strong></TextBlock><TextBlock title="Top-5 ACC">真值是否在前五名<br/><strong style={{color:teal}}>候選集合的覆蓋率</strong></TextBlock><TextBlock title="mAP">各類 AP 的平均<br/><strong style={{color:teal}}>需要清楚的計算協議</strong></TextBlock></div><div style={{marginTop:45}}><Callout>本文的 Top-1／Top-5 mAP 命名較特殊，重現前應確認實作</Callout></div></Frame>;

const Results: Page = () => <Frame layout="Results" section="03 方法與實驗" title="換一個指標，排名就可能改變" sub="直接看原文 Table 4；粗體數字是各欄最高值，單位為 %" source="PingTactics，Table 4，p. 13；§5.1"><div style={row}><div style={{flex:1.2}}><Fig src={resultsTable} alt="原文 Table 4：八個模型的 Top-1 與 Top-5 ACC、mAP 完整結果及表註" h={620}/></div><div style={{flex:1,...col}}><TextBlock title="只選一個答案">Top-1 ACC：VideoMAE V2<br/><strong style={{color:teal}}>80.82%</strong></TextBlock><TextBlock title="換個指標看">Top-1 mAP：MoViNet，81.35%<br/>Top-5 mAP：MS-TANet，97.52%</TextBlock><Callout>先說清楚要比什麼，<br/>再回答哪個模型最好</Callout></div></div></Frame>;

const Ablation: Page = () => <Frame layout="Ablation" section="03 方法與實驗" title="相對 TSM，完整模型增加 3.14 個百分點" sub="原文 Table 5：逐項檢查模型設計的效果" source="PingTactics，Table 5，p. 14；§5.2"><Fig src={ablationTable} alt="原文 Table 5：TSM、多尺度、注意力與完整 MS-TANet 的四項指標" h={405}/><div style={{marginTop:35,...row}}><div style={{flex:1,paddingTop:12}}><div style={{fontSize:64,fontWeight:800,color:teal}}>+3.14 pp</div><div style={{fontSize:30,marginTop:12}}>Top-1 ACC：76.93 − 73.79</div></div><div style={{flex:1.4,alignSelf:'center'}}><Callout>先比第一列與最後一列；<br/>中間兩列保留作者原名，不當成累加步驟</Callout></div></div></Frame>;

const ScaleCount: Page = () => <Frame layout="ScaleCount" section="03 方法與實驗" title="三種時間尺度，在本實驗達到最高分" sub="原文 Table 6：四個指標都在三種尺度時最高" source="PingTactics，Table 6，p. 14；§5.2"><Fig src={scalesTable} alt="原文 Table 6：一到五種時間尺度的四項指標與完整表註" h={470}/><div style={{marginTop:35}}><Callout>增加到四或五種沒有繼續進步；更多時間範圍不一定更有用</Callout></div></Frame>;

const Failure: Page = () => <Frame layout="Failure" section="03 方法與實驗" title={<>錯誤集中在<br/>模糊、遮擋<br/>與近似動作</>} sub="點擊討論按鈕，思考要補的資訊" source="Table 7；§5.3"><FailureDemo/></Frame>;

const Matrix: Page = () => <Frame layout="Matrix" section="04 戰術分析" title="先計數，再談動作之間的關係" sub="Mᵢⱼ：A 的動作 i 之後，B 接動作 j 的次數" source="§4.2，Eq. 1；Fig. 7"><div style={row}><div style={{flex:1}}><Fig src={matrixCount} alt="Fig. 7：全體選手動作共現矩陣" h={550}/></div><div style={{flex:1,...col,justifyContent:'center'}}><div style={{fontSize:52,color:teal,fontWeight:700}}>Mᵢⱼ = Σ 𝟙(Aₖ = i, Bₖ₊₁ = j)</div><TextBlock title="有方向的相鄰轉移">Serve → Drop Shot<br/>不同於 Drop Shot → Serve</TextBlock><Callout>先固定選手視角、時間方向與結果定義</Callout></div></div></Frame>;

const Probability: Page = () => <Frame layout="Probability" section="04 戰術分析" title="互動：機率的意義，由分母決定" sub="教學用 2 × 2 例子，數字不是論文觀測值" source="§4.2，Eq. 3；教學數值"><ProbabilityDemo/></Frame>;

const Quadrants: Page = () => <Frame layout="Quadrants" section="04 戰術分析" title="四象限的編號，必須連同定義一起讀" sub="Fig. 6 與案例段落的標記並非完全一致" source="Fig. 6；§5.4–5.5.2"><div style={row}><div style={{flex:1.15}}><Fig src={quadrantLogic} alt="Fig. 6：依 score、next_action 判斷的四象限分派邏輯" h={570}/></div><div style={{flex:1,...col}}><TextBlock title="一般分析：Fig. 6">依 score 與 next_action 分支<br/>Q1–Q4 保留作者編號</TextBlock><TextBlock title="Calderano 案例：§5.5.2">Q4 = Hugo 得分<br/>Q3 = Hugo 失分</TextBlock><Callout>後文將以「得分／失分」明說語意</Callout></div></div></Frame>;

const Patterns: Page = () => <Frame layout="Patterns" section="04 戰術分析" title="高頻配對描述常見情境，不等於最佳選擇" sub="以下保留 §5.4 的象限標記" source="Fig. 8；§5.4"><div style={row}><div style={{flex:1}}><Fig src={matrixProb} alt="Fig. 8：四象限正規化動作機率" h={540}/></div><div style={{flex:1,...col}}><TextBlock title="Q1 / Q2">Serve → Drop Shot<br/><strong style={{fontSize:55,color:teal}}>0.190 / 0.206</strong></TextBlock><TextBlock title="Q3 / Q4">Backhand Flip → Backhand Flip<br/><strong style={{fontSize:55,color:teal}}>0.117 / 0.163</strong></TextBlock><div style={{fontSize:29,color:orange}}>零次觀測 ≠ 不可能發生</div></div></div></Frame>;

const Entropy: Page = () => <Frame layout="Entropy" section="04 戰術分析" title="熵衡量分布多樣性，不衡量戰術優劣" sub="H = −Σ Pᵢⱼ log Pᵢⱼ" source="Eq. 4；§5.4 正文數值，原文無對應圖表；長條圖為輔助重繪"><div style={{marginTop:45}}><Bar label="Q1" value={2.98} max={4} unit=""/><Bar label="Q2" value={2.86} max={4} unit=""/><Bar label="Q3" value={3.18} max={4} unit="" accent/><Bar label="Q4" value={3.19} max={4} unit="" accent/></div><div style={{...row,marginTop:45}}><TextBlock title="較低 H">少數配對較集中</TextBlock><TextBlock title="較高 H">配對分布較分散</TextBlock><TextBlock title="不可直接推論">更強、更有創意、較難預測</TextBlock></div></Frame>;

const Hugo: Page = () => <Frame layout="Hugo" section="04 戰術分析" title="Calderano：從群體統計轉到個人模式" sub="案例取自測試集；先辨識常見來回配對" source="Fig. 9；§5.5.1"><div style={row}><div style={{flex:1}}><Fig src={hugoMatrix} alt="Fig. 9：Hugo Calderano 個人動作機率矩陣" h={570}/></div><div style={{flex:1,...col}}><TextBlock title="Serve → Drop Shot">Q1：0.258<br/>Q2：0.188</TextBlock><TextBlock title="Drive → Drive">Q1：0.109<br/>Q2：0.129</TextBlock><Callout>需要先核對 A / B 視角，才能談誰發起、誰回應</Callout></div></div></Frame>;

const HugoEnd: Page = () => <Frame layout="HugoEnd" section="04 戰術分析" title="終局動作分布，提供可追查的訓練線索" sub="此處使用案例的 Q4 得分／Q3 失分定義" source="Figs. 9–10；§5.5.2"><div style={row}><div style={{flex:1.15}}><Fig src={hugoOutcomes} alt="Fig. 10：Calderano 得分與失分情境的終局動作分布" h={360}/><div style={{marginTop:30}}><Callout>動作占終局樣本的比例，不是該動作的成功率</Callout></div></div><div style={{flex:0.85,...col}}><Metric value="0.250" label="得分終局：Backhand Flip" detail="作者報告的 Q4 終局動作占比"/><Metric value="0.334" label="失分終局：對手 Drive" detail="作者報告的 Q3 對手動作占比"/></div></div></Frame>;

const PositionCritique: Page = () => <Frame layout="PositionCritique" section="05 論文評論 / 位置資訊" title="位置有標註，但它帶來什麼幫助還沒驗證" sub="摘要與研究特色強調 positional dynamics；實驗尚未展示位置的作用" source="PingTactics，摘要、§1、§3.2、§4–5；以下為導讀評論"><div style={{...row,marginTop:20}}><TextBlock label="論文有說明" title="擊球時所在的球台區域">§3.2：Player Positions<br/>Table zone occupied at contact</TextBlock><TextBlock label="重現時缺少" title="區域如何定義？">分幾區、邊界在哪裡？<br/>正文未交代分區圖與規則</TextBlock></div><div style={{...row,marginTop:36}}><TextBlock title="辨識實驗">未展示位置標註作為輸入<br/>也未比較加入位置前後的效果</TextBlock><TextBlock title="戰術統計">按動作配對與結果分組<br/>未按站位或位置條件比較</TextBlock></div><div style={{marginTop:32}}><Callout>資料欄位的潛力，還需要「位置如何改變判斷」的實驗支持</Callout></div></Frame>;

const PipelineCritique: Page = () => <Frame layout="PipelineCritique" section="05 論文評論 / 流程驗證" title="辨識與戰術分析，還沒接成完整驗證流程" sub="一邊評估片段分類，另一邊統計資料集標籤；兩者之間缺少驗證" source="PingTactics，Fig. 1、§3.2、§4.2、§5.1、§5.4–5.5；流程為導讀圖解"><div style={{display:'grid',gridTemplateColumns:'250px 1fr 80px 1fr',gap:28,alignItems:'center',marginTop:20}}><div style={{fontSize:31,color:teal,fontWeight:700}}>辨識實驗</div><TextBlock title="已標註邊界的片段">機器預標註、人工修訂</TextBlock><Arrow/><TextBlock title="模型分類 → ACC / mAP">未報告時間定位效能</TextBlock><div style={{fontSize:31,color:teal,fontWeight:700}}>戰術分析</div><TextBlock title="資料集的動作標籤">人工校訂的動作與關係</TextBlock><Arrow/><TextBlock title="配對矩陣 → 戰術解讀">未展示以預測標籤重建的結果</TextBlock></div><div style={{marginTop:36}}><Callout>還缺：連續影片 → 自動找出擊球 → 分類 → 戰術統計<br/>每一階段的錯誤，最後會讓分析偏差多少？</Callout></div></Frame>;

const UncertaintyCritique: Page = () => <Frame layout="UncertaintyCritique" section="05 論文評論 / 統計證據" title="差 0.76 個百分點，還不足以證明穩定領先" sub="MS-TANet 76.93% vs. MoViNet 76.17%：比較的是 Top-1 ACC" source="PingTactics，Table 4、§3.3、§5 切分協議；樣本換算為假設示例"><div style={row}><div style={{flex:1.1}}><Fig src={resultsTable} alt="原文 Table 4：MS-TANet 與 MoViNet 的 Top-1 ACC 為 76.93 與 76.17" h={620}/></div><div style={{flex:1,...col,gap:22}}><TextBlock title="只看到表中的點估計">未報告多種隨機種子的結果<br/>標準差、信賴區間與顯著性檢定</TextBlock><TextBlock title="假設測試集有 630 筆">1 個百分點 ≈ 6 筆<br/>0.76 個百分點 ≈ 5 筆淨差<br/><span style={{fontSize:25,color:orange}}>實際測試片段數未確認；20% 按比賽數切分</span></TextBlock><Callout>表中可以排序，<br/>但排名是否穩定仍待驗證</Callout></div></div></Frame>;

function Detail({item,status,note}:{item:string;status:'有'|'沒有'|'不確定';note?:string}) {const c=status==='有'?teal:status==='沒有'?orange:muted;return <div style={{display:'grid',gridTemplateColumns:'150px 480px 1fr',gap:28,alignItems:'center',padding:'8px 20px',fontSize:28,lineHeight:1.4,borderBottom:`1px solid ${line}`}}><span style={{color:c,fontWeight:700,borderTop:`2px solid ${c}`,padding:'8px 0'}}>{status}</span><span style={{fontWeight:700}}>{item}</span><span style={{color:muted}}>{note}</span></div>}

const NameCritique: Page = () => <Frame layout="NameCritique" section="05 論文評論 / 模型命名" title="名字有 TANet，MS-TANet 卻是從 TSM 改來的" sub="§4.1 原文：MS-TANet extends TSM；全文沒有寫出 MS-TANet 的全名" source="PingTactics，§4.1、Table 3、Table 4、References [24]、[26]"><div style={row}><TextBlock label="基線 TANet / 參考文獻 [26]" title="引用的其實是 TAM">原文：Temporal Adaptive Module<br/>本文卻稱 Temporal Attention Network<br/>ResNet152・16 段・Top-1 58.33%</TextBlock><TextBlock label="本文提出 / MS-TANet" title="真正的基礎是 TSM">ResNet50-D・8 段，與 TSM 相同<br/>加上多尺度取樣與自適應注意力<br/>Top-1 76.93%</TextBlock></div><div style={{marginTop:40}}><Callout>名稱容易讓人以為是「改良版 TANet」；<br/>全名推測為 Multi-Scale Temporal Attention Network，原文未寫</Callout></div></Frame>;

const DetailCritique: Page = () => <Frame layout="DetailCritique" section="05 論文評論 / 模型細節" title="只有兩段文字，照著寫不出同一個模型" sub="全文 4 條公式都屬於戰術分析；MS-TANet 沒有公式、沒有架構圖" source="PingTactics，§3、§4.1、§5.2、Tables 3、5、6"><Detail status="有" item="基礎架構與骨幹" note="TSM＋ResNet50-D，8 段，輸入 224"/><Detail status="有" item="尺度數量" note="消融比較 1–5 種，選定 3 種"/><Detail status="沒有" item="各尺度的時間視窗長度"/><Detail status="沒有" item="8 段如何分配給 3 種尺度"/><Detail status="沒有" item="多尺度特徵如何融合"/><Detail status="沒有" item="注意力怎麼計算、放在哪一層"/><Detail status="沒有" item="訓練設定" note="學習率、訓練輪數、預訓練權重"/><Detail status="不確定" item="模型程式碼" note="只宣告公開標註資源"/><div style={{marginTop:24}}><Callout>無法重現；Table 6 的「3 種尺度」是否含注意力，也無從確認</Callout></div></Frame>;

const ContextCritique: Page = () => <Frame layout="ContextCritique" section="05 論文評論 / 戰術脈絡" title="相鄰兩拍的配對，還不足以描述完整戰術" sub="Eq. 1–3 記錄配對次數與占比，沒有保留更早的攻防歷史" source="PingTactics，§3.2、§4.2 Eqs. 1–3、§6；三拍鏈為教學示意"><div style={{display:'flex',gap:30,alignItems:'center',marginTop:10}}><Node actor="較早的第 1 拍" action="Serve"/><Arrow/><div style={{border:`3px solid ${teal}`,padding:'22px 30px',display:'flex',gap:30,alignItems:'center'}}><Node actor="第 2 拍" action="Drop Shot"/><Arrow/><Node actor="第 3 拍" action="Drive"/></div><div style={{fontSize:30,color:muted,lineHeight:1.6}}>同一個配對格子<br/>不保留更早一拍</div></div><div style={{...row,marginTop:34}}><TextBlock title="同樣動作，情境可能不同">落點、旋轉、球員站位<br/>當前比分與壓力未納入矩陣</TextBlock><TextBlock title="可以怎麼補？">比較三拍以上的序列<br/>依空間與比賽情境分組</TextBlock></div><div style={{marginTop:30}}><Callout>只統計兩拍 ≠ 已建立一階馬可夫模型<br/>本文是配對分布；未檢驗「更早歷史是否無關」</Callout></div></Frame>;


function Cls({en,zh}:{en:string;zh:string}) {return <div style={{borderBottom:`1px solid ${line}`,padding:'16px 0'}}><div style={{fontSize:31,fontWeight:700}}>{en}</div><div style={{fontSize:27,color:muted,marginTop:6}}>{zh}</div></div>}
function ScaleRow({label,p2,pt,note}:{label:string;p2:string;pt:string;note?:string}) {return <div style={{display:'grid',gridTemplateColumns:'300px 1fr 1fr',alignItems:'center',gap:32,padding:'26px 0',borderTop:`2px solid ${line}`}}><div style={{fontSize:32}}>{label}{note&&<div style={{fontSize:24,color:muted,marginTop:8}}>{note}</div>}</div><div style={{fontSize:56,fontWeight:500,color:teal}}>{p2}</div><div style={{fontSize:56,fontWeight:500,color:ink}}>{pt}</div></div>}
function CmpRow({dim,p2,pt,win,head=false}:{dim:string;p2:string;pt:string;win:string;head?:boolean}) {return <div style={{display:'grid',gridTemplateColumns:'220px 1fr 1fr 230px',gap:28,alignItems:'center',padding:'13px 20px',fontSize:28,lineHeight:1.4,background:head?pale:'transparent',borderBottom:`1px solid ${line}`,fontWeight:head?700:400,color:head?teal:ink}}><span style={{fontWeight:700}}>{dim}</span><span>{p2}</span><span>{pt}</span><span style={{color:head?teal:win.startsWith('P²')?teal:win==='看用途'?muted:orange,fontWeight:700}}>{win}</span></div>}

const P2Taxonomy: Page = () => <Frame layout="P2Taxonomy" section="05 論文評論 / 對照 P²ANet" title="八類動作，與 P²ANet 的 8 類完全相同" sub="P²ANet（Bian et al., 2024）是 PingTactics 引用的參考文獻 [3]" source="P²ANet，Fig. 1、§3.1–3.2；PingTactics，§3.3、§4.2"><div style={row}><div style={{flex:1.5,display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}><Cls en="Serve" zh="發球"/><Cls en="Drive" zh="攻球"/><Cls en="Control" zh="控制球"/><Cls en="Step-around Drive" zh="側身攻球"/><Cls en="Drop Shot" zh="短球／擺短"/><Cls en="Flip" zh="挑打"/><Cls en="Long Push" zh="長搓"/><Cls en="Backhand Flip" zh="反手擰拉"/></div><div style={{flex:1}}><TextBlock label="P²ANet 多一層" title="14c：發球再細分 7 種">Side Spin、Spin/No-Spin<br/>Reverse Pendulum、Squatting<br/>Hook、Normal、Neutral<br/>8c 把這 7 種合併成 Serve</TextBlock></div></div><div style={{marginTop:36}}><Callout>PingTactics 只有合併後的 8 類；正文未說明分類沿用自 P²ANet</Callout></div></Frame>;

const P2Overlap: Page = () => <Frame layout="P2Overlap" section="05 論文評論 / 對照 P²ANet" title="PingTactics 的比較表，低估了 P²ANet" sub="Table 2 把 P²ANet 標成沒有位置、沒有前後拍；但 P²ANet 原文另有標註" source="P²ANet，§3.1 Annotation、Table 2；PingTactics，Table 2、Table 3"><div style={row}><TextBlock label="P²ANet §3.1 已標註" title="不只動作類別">球在球台上的落點<br/>得失分、擊球選手<br/>正手／反手、是否發球</TextBlock><TextBlock label="前後拍" title="可由時間戳推得">每拍都有起訖時間<br/>依序排列就能接回回合<br/>只是沒存成明確欄位</TextBlock><TextBlock label="實驗設定" title="基準設定逐項相同">TSN、TSM、SlowFast：<br/>ResNet50-D・8 段・224<br/>MoViNet-A0・50 段・172</TextBlock></div><div style={{marginTop:40}}><Callout>PingTactics 真正新增的是：把前後拍與回合結構寫成明確欄位，<br/>並在其上做戰術分析</Callout></div></Frame>;

const P2Scale: Page = () => <Frame layout="P2Scale" section="05 論文評論 / 對照 P²ANet" title="規模相差約 44 倍，但 PingTactics 資料較新" sub="P²ANet 的動作片段數約為 PingTactics 的 44 倍" source="P²ANet，§3.2 General Statistics、Table 1；PingTactics，Table 1、§3.1、§3.3"><div style={{display:'grid',gridTemplateColumns:'300px 1fr 1fr',gap:32,fontSize:30,fontWeight:700,paddingBottom:14}}><span/><span style={{color:teal}}>P²ANet</span><span style={{color:orange}}>PingTactics</span></div><ScaleRow label="動作片段" p2="139,075" pt="3,169"/><ScaleRow label="影片來源" note="P²ANet 共 2,721 段影片" p2="200+ 場賽事" pt="7 位男單"/><ScaleRow label="比賽年份" p2="2017–2021" pt="2023–2025"/><div style={{marginTop:34}}><Callout>辨識模型需要量與多樣性；分析現役頂尖選手需要新資料</Callout></div></Frame>;

const P2Dimensions: Page = () => <Frame layout="P2Dimensions" section="05 論文評論 / 對照 P²ANet" title="多面向比較：各有所長" sub="依兩篇論文原文整理；「較優」為導讀判斷" source="P²ANet，§3–4、Table 3；PingTactics，§3、§5"><CmpRow head dim="面向" p2="P²ANet" pt="PingTactics" win="較優"/><CmpRow dim="任務" p2="未剪輯影片：辨識＋定位＋偵測" pt="剪好片段：辨識＋戰術分析" win="看用途"/><CmpRow dim="分類" p2="14 類＋8 類兩版本" pt="8 類" win="P²ANet"/><CmpRow dim="標註結構" p2="落點、得失分、選手、正反手" pt="明確前後拍、回合 ID、拍間間隔" win="PingTactics"/><CmpRow dim="標註品質" p2="抽檢精確度約 85% → 95%" pt="專家多輪審查，未量化" win="P²ANet"/><CmpRow dim="畫質篩選" p2="≥720p" pt="≥1080p、≥25 fps、無換鏡" win="PingTactics"/><CmpRow dim="資料切分" p2="論文未清楚說明" pt="依比賽、依選手切分" win="PingTactics"/><CmpRow dim="視角" p2="分正面／背面選手評估" pt="未區分" win="P²ANet"/></Frame>;

const P2Verdict: Page = () => <Frame layout="P2Verdict" section="05 論文評論 / 對照 P²ANet" title="哪個比較好？先問要拿來做什麼" sub="作為資料集與 benchmark，P²ANet 較紮實；PingTactics 的價值在戰術結構" source="P²ANet，§3–4；PingTactics，§3–5；導讀整理"><div style={row}><TextBlock label="選 P²ANet" title="訓練與評測辨識模型">量大、類別細、選手多<br/>可做時間定位與偵測<br/>有量化的標註品質</TextBlock><TextBlock label="選 PingTactics" title="戰術序列與選手分析">前後拍、回合現成可用<br/>資料新、以選手為中心<br/>已有象限分析示範</TextBlock></div><div style={{marginTop:44}}><Callout>延伸方向：用 P²ANet 的時間戳、落點與得失分串成回合，<br/>以約 44 倍的資料重新檢驗 PingTactics 的戰術結論</Callout></div></Frame>;

const Limits: Page = () => <Frame layout="Limits" section="05 討論與總結" title={<>從描述模式<br/>到實際建議，<br/>還差哪些證據？</>} sub="以下為基於本文設計的研究討論" source="§5.1 Generalization；§6；導讀討論"><div style={row}><TextBlock label="資料" title="更廣的測試人口">女子、業餘、不同球風<br/>跨選手與跨視角測試</TextBlock><TextBlock label="估計" title="不確定性與分母">樣本數、置信區間<br/>條件成功率與低頻配對</TextBlock><TextBlock label="部署" title="完整流程驗證">分類錯誤如何影響戰術統計<br/>教練介入與長期成效</TextBlock></div><div style={{marginTop:48}}><Callout>辨識 benchmark、描述性戰術分析、因果訓練效果，是三層證據</Callout></div></Frame>;

const Repro: Page = () => <Frame layout="Repro" section="05 討論與總結" title="重現之前，先對齊四個關鍵定義" sub="讓數字可比較，也讓戰術語意可追溯" source="§3、§4、§5；導讀整理"><div style={{...row,marginBottom:32}}><TextBlock title="樣本與切分">唯一動作數、match ID<br/>跨球員視角的比賽去重</TextBlock><TextBlock title="模型與指標">時間視窗與注意力實作<br/>Top-1／Top-5 mAP 算法</TextBlock></div><div style={row}><TextBlock title="象限與結果">score 編碼、null 語意<br/>一般分析與個案重新標記</TextBlock><TextBlock title="統計支持度">每格計數與分母<br/>預測標籤 vs. 人工標註</TextBlock></div></Frame>;

const Takeaways: Page = () => <Frame layout="Takeaways" section="05 討論與總結" title="PingTactics 的價值，在於把單拍連成回合" sub="資料結構、辨識實驗、戰術統計各自貢獻一層" source="§1–6；導讀總結"><Steps><Step><div style={{marginBottom:26}}><Callout><strong style={{display:'block',fontSize:38,marginBottom:12}}>01　關係標註是核心</strong>prev / next、回合索引與結果，讓片段具備脈絡</Callout></div></Step><Step><div style={{marginBottom:26}}><Callout><strong style={{display:'block',fontSize:38,marginBottom:12}}>02　最佳模型取決於指標</strong>MS-TANet 改善 TSM；VideoMAE V2 的 Top-1 ACC 更高</Callout></div></Step><Step><Callout><strong style={{display:'block',fontSize:38,marginBottom:12}}>03　戰術矩陣產生待驗證的假說</strong>讀機率之前，先問分母、視角與結果定義</Callout></Step></Steps></Frame>;

const FullResults: Page = () => <Frame layout="FullResults" section="附錄 A" title="完整基準結果：原文 Table 4" sub="單位：%；保留原文模型名稱、四項指標與粗體標記" source="PingTactics，Table 4，p. 13"><Fig src={resultsTable} alt="原文 Table 4 完整表格：TANet、TSN、TSM、SlowFast、ViViT、MoViNet、VideoMAE V2、MS-TANet" h={640}/></Frame>;

const Reading: Page = () => <Frame layout="Reading" section="附錄 B" title="延伸閱讀與論文定位" sub="回到原始證據，分清資料集、模型與戰術研究" source="p. 1；References [3]、[13]、[41]"><div style={{...col,gap:30}}><TextBlock title="PingTactics — Gong et al., 2026">ACM TOMM 22(4), Article 93, pp. 1–22<br/><a href="https://doi.org/10.1145/3788868" target="_blank" rel="noreferrer" style={{color:teal}}>doi.org/10.1145/3788868</a></TextBlock><div style={row}><TextBlock title="P²ANet — Bian et al., 2024">密集桌球動作偵測<br/>論文參考文獻 [3]</TextBlock><TextBlock title="ViSTec — He et al., 2024">技術辨識與戰術脈絡<br/>論文參考文獻 [13]</TextBlock><TextBlock title="VideoMAE V2 — Wang et al., 2023">遮罩影片預訓練<br/>論文參考文獻 [41]</TextBlock></div><div style={{fontSize:26,color:muted}}>論文宣告的資料資源：github.com/PingTactics/PingTactics</div></div></Frame>;

export const notes: (string | undefined)[] = [
  "今天我們一起看一個滿有意思的問題：電腦看桌球，可以只認出「這一拍是什麼」，也可以試著看懂「這幾拍在怎麼攻防」。PingTactics 就是在把這兩件事接起來。\n不用先懂桌球或深度學習，我們會從一個回合開始，順便看看前面的研究 ViSTec 怎麼利用前一拍幫忙判斷。接著再看這篇收了什麼資料、模型表現如何，最後聊聊能不能拿來幫助訓練。\n［約 1 分鐘；全場抓 60–75 分鐘，含後段六點評論與 P²ANet 對照，最後兩頁備用。］\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，p. 1；Table 7。DOI: https://doi.org/10.1145/3788868。",
  "大家先看中間這一拍。如果只看到反手擰拉，你知道他是在搶攻，還是其實被對手壓著打嗎？光靠這個動作名稱，還不太夠。\n往前看，對手送來什麼球；往後看，對手怎麼接，這一分怎麼結束，意思就比較完整了。圖上的 null 是沒有合法的下一次回球，還要搭配得失分才能知道誰贏。\n［依序按右鍵。］第一個問題是「這一拍是什麼」，第二個是「這幾拍怎麼連起來」。這條鏈是教學例子，不是真實比賽紀錄。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§1，§3.2，§5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "今天大概分成這四段。先看資料怎麼記，再看模型怎麼看影片，接著直接讀論文的結果表，最後聊戰術。\n前面先插一個背景：ViSTec 已經在研究怎麼用前一拍的線索幫助辨識。知道它的想法，再回頭看 PingTactics 為什麼要記前後拍，會容易很多。\n數學不用急著背，我們只抓每個方法想解決什麼問題。大家有疑問可以隨時打斷，最後也會留時間討論。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§1–6。DOI: https://doi.org/10.1145/3788868。",
  "先看 ViSTec 的想法。桌球很快，球拍又小，有時候連人都看不清楚。它就想：既然這一拍很模糊，能不能問問前一拍，提供一點線索？\n左邊是原文架構圖，不用追所有小方塊。先找出每次擊球，再用畫面猜技術；旁邊的圖則記錄不同技術通常怎麼接。每個點是一種技術，箭頭的權重代表接續關係。\n這張圖先從訓練資料的技術序列建立，訓練時還會調整。分類時把畫面分數和前一拍對應的轉移權重合起來，所以它不是寫死「上一拍是什麼，下一拍就一定是什麼」。\n來源：He et al., ViSTec (2024)，提供的 PDF pp. 1–4，Fig. 1、Eq. 7。https://doi.org/10.1609/aaai.v38i8.28692。原圖擷取自 Fig. 1，© 2024 AAAI，未改繪。",
  "那它跟今天這篇有什麼關係？PingTactics 在相關研究裡有引用 ViSTec，兩篇都覺得單看一拍不夠。\n可以這樣分：ViSTec 比較在意「怎麼用前一拍幫電腦認準這一拍」；PingTactics 比較在意「資料能不能把前一拍、下一拍和結果都記清楚，方便做辨識和戰術研究」。MS-TANet 的基底是 TSM，不能因此說它直接接上了 ViSTec 的圖模型。\n底下用發球、短球、上旋球連成三拍。ViSTec 提到，連續三拍常是戰術分析的基本單位：自己出球、看對手回應，再做下一個選擇。這是概念例子，沿用 ViSTec 的英文名稱，別直接當成 PingTactics 類別的一對一翻譯。\n來源：PingTactics，§2.1、§3.2、§4.1，https://doi.org/10.1145/3788868；ViSTec，Introduction、Data Descriptions and Notations、Eq. 7，https://doi.org/10.1609/aaai.v38i8.28692。中文流程為教學圖解。",
  "前面看到，ViSTec 會用前一拍幫忙辨認眼前這拍。作者接著問：資料本身能不能把這些關係留下來？\nTTStroke-21 主要看單個動作，P²ANet 很適合找出影片裡密集或重疊的擊球。不過，如果想問『對手上一拍打了什麼、我怎麼回、最後誰得分』，光有單拍的類別還不夠。\n所以 PingTactics 把前一拍、下一拍和得分結果串到同一個回合裡。這樣就能開始研究球員怎麼互相回應，以及哪些動作組合常出現在得分或失分情境。這是作者建立資料集的核心動機；後面也要檢查，論文的實驗是否真的用上這些資訊。\n\n來源：Gong et al., PingTactics，§1–2，參考文獻 [3]、[27]。",
  "這張是作者的總覽圖。我們先沿著它走一遍：從比賽影片開始，記下每一拍，再整理動作、時間、位置和結果。\n接著分兩條路。一條讓模型練習認動作；另一條把一拍接一拍的關係整理成表，看哪些攻防常常一起出現。後面會把這兩條路分開說。\n先記住一件事：這篇有做辨識實驗，也有分析戰術資料，但還沒有完整驗證「全自動辨識之後，給教練的建議到底準不準」。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 1，§1。DOI: https://doi.org/10.1145/3788868。",
  "資料裡有七位頂尖男單選手。作者用 2025 年 3 月 27 日的排名，挑出五位非中國選手，再加上樊振東和林詩棟。所以這是當時的取樣方式，不是現在的排名。\n影片至少要有 1080p、每秒 25 格，同一回合也不能一直換鏡頭。這樣比較容易看清楚、標得準。\n但大家可以想一下：如果改成社團練球的手機影片，或者換成不同程度的球員，模型還認不認得出來？這份實驗還沒有回答這些情況。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 1；§3.1。DOI: https://doi.org/10.1145/3788868。",
  "一筆資料可以想成一張「這一拍的小卡」。除了影片，還會記他打了什麼、什麼時候打、位置在哪裡，以及前後發生什麼事。\n論文把這些合在一起稱為 multimodal。這裡主要是影片加上多種標註，不是已經同時拿聲音、手環感測器和影片來做融合。\n另外也有回合編號、這是第幾拍、兩拍相隔多久。記住，資料有這些欄位，不代表每個辨識模型都把它們拿來當輸入。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 2；§3.2；§6。DOI: https://doi.org/10.1145/3788868。",
  "用一個小例子看：A 發球、B 擺短、A 再進攻，最後 B 沒有合法回球。每一拍都知道自己的前一拍和下一拍是誰，就能把整段接回來。\n這裡的 null 是結束的記號，不是一種擊球動作。這也是為什麼我們不能把它跟發球、攻球當成完全一樣的類別。\n往前和往後都能查，修改標註時也比較容易檢查有沒有接錯。不過，如果要做即時預測，下一拍還沒發生，就不能偷看它；離線分析和即時預測要分清楚。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.1–3.2；§5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "這個流程很像先請電腦打草稿，再請懂桌球的人校稿。先切出回合，模型猜每次動作在哪裡，再用 CVAT 這個標註工具逐格修正。\n最後還要檢查：時間順序對不對？前後拍有沒有接錯？同一個回合的資訊有沒有互相矛盾？\n專家參與很有幫助，但我們還是會想知道：如果換另一組人來標，答案會不會很接近？這一段沒有提供完整的一致性數字，可以當成後續要追問的問題。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.2。DOI: https://doi.org/10.1145/3788868。",
  "左邊先看大概的形狀就好。很多回合在兩到七拍就結束，也有少數打得比較久，所以不是每個回合都一樣長。\n右邊更有感：反手擰拉平均只有 0.385 秒，大概不到半秒；發球卻有 1.335 秒。這就帶出一個問題：模型每次都看一樣長的片段，真的合適嗎？\n正文報告有 3,169 個標註片段。不過另一張頻率圖同時算了目前、前一拍和下一拍三個欄位，不能把那些數字直接加起來當作不同片段的總數。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.3；Figs. 3、5。DOI: https://doi.org/10.1145/3788868。",
  "這頁不用背八個英文，先抓大方向：有發球和控制短球的，也有比較積極進攻的動作。中文是幫大家理解，真正對照實驗時仍以英文類別為準。\n像 Drive 和 Step-around Drive，看起來都在攻球，但後者還涉及側身移動；Flip 和 Backhand Flip 也可能只差一些很細的線索。\nnull 另外放在旁邊，因為它是沒有合法後續回球的記號。資料裡有些動作多、有些少，這也會影響模型好不好學。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.2–3.3；§4.2。DOI: https://doi.org/10.1145/3788868。",
  "想像你把同一場比賽的前一秒拿來練習，後一秒拿來考試，電腦可能早就認得背景和球員了，分數會太樂觀。\n所以作者用整場比賽來分：目標大約七成訓練、一成驗證、兩成測試，同一場的片段不會拆到不同組。\n不過，測試時還是同一批選手，只是換沒看過的比賽。因此這是在考「熟悉的球員打另一場」，還不是「完全陌生的球員也能認得準」。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§5：Split Protocol；§5.1。DOI: https://doi.org/10.1145/3788868。",
  "這一排名字不用一次記住，可以把它們想成看影片的不同方法。有的隔一段抽幾個畫面，有的特別處理快速變化，有的用 Transformer 找畫面之間的關係。\nSlowFast 就很直覺，一條路慢慢看，一條路快速看；VideoMAE V2 則先用遮住部分影片、再學著補回資訊的方式做預訓練。\n但這不是只換一個零件的公平對照：骨幹大小、看幾格影片、預訓練都不同。所以後面比較的是整套設定的表現，不能把差距全部算在某個小技巧上。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.1；Table 3。DOI: https://doi.org/10.1145/3788868。",
  "MS-TANet 的想法可以分成兩句：第一，我要看多長的一段影片？第二，哪些片段值得多注意？\n它是在 TSM 上加上多尺度取樣和自適應注意力。前者讓模型同時看到快速細節和比較長的動作過程，後者幫忙把注意力放在重要片段。\n名字裡雖然有 TANet，但別直接把它想成上一頁那個 TANet 的改版。這張圖是依文字整理的概念圖，論文沒有把所有視窗長度、公式和串接細節都交代完整。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.1；Table 3。DOI: https://doi.org/10.1145/3788868。",
  "我們來切換看看。只看擊球附近這一小段，可能看得見揮拍，卻漏掉球員之前往旁邊移動的過程。\n［點「三種尺度」。］現在多看一點，可以把準備、擊球、收拍串起來。這就是同時看短片段和長片段的直覺。\n但也不是看越長越好，因為會混進空檔或不相關動作。圖上的寬度只是幫助理解，不是作者實際用了幾格或幾秒；等一下再看真正的實驗表。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.1；Table 6；教學重繪。DOI: https://doi.org/10.1145/3788868。",
  "先把指標想成考試規則。Top-1 就是只能交一個答案，看答對多少；Top-5 像是可以交五個候選，正解在裡面就算過關，所以自然比較寬鬆。\nmAP 則是看各類別的排序表現再平均。本文還用了 Top-1 mAP、Top-5 mAP 這些名稱，但細節沒有寫得很完整，我們先照原表讀，不把它們跟正確率混在一起。\n如果你是教練，願意自己從五個候選裡挑，Top-5 可能有用；如果要完全自動統計，第一個答案能不能答對就更直接了。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§5.1 Metrics；Table 4。DOI: https://doi.org/10.1145/3788868。",
  "這次直接看論文原表，不用在不同長條圖之間切來切去。先找 Top-1 的 ACC 欄，最高的是 VideoMAE V2，80.82%；MS-TANet 是 76.93%。\n再看右邊，Top-5 mAP 最高才是 MS-TANet，97.52%。所以問誰最好，要先說你在比哪一欄。原文結論有一句說 MS-TANet 的 Top-1 領先，跟表格不一致，這裡以表格為準。\n還有個小細節：97.52 和 ViViT 的 97.47 只差 0.05 個百分點。沒有多跑幾次的波動範圍，我們先別把這麼小的差距說得太滿。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 4；§5.1；§6。DOI: https://doi.org/10.1145/3788868。",
  "「消融」聽起來有點硬，其實就是把零件拿掉或加回來，看看差在哪裡。\n先比第一列和最後一列：73.79 到 76.93，差 3.14 個百分點。這說明在這次實驗裡，完整版本比原本的 TSM 好。\n中間兩列原文用了加號，但表格和正文沒有把累加方式講得非常清楚。所以我們保留原表，不硬拆成「第一個零件貢獻多少，第二個再貢獻多少」。也還需要多次實驗，才能知道差距穩不穩。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 5；§5.2。DOI: https://doi.org/10.1145/3788868。",
  "這張是在問：同時看幾種時間範圍比較好？先沿著左邊從一種看到五種，再看分數。\n一到三種有進步，三種時 Top-1 ACC 是 76.93%，四個指標也都最高。但四種、五種就沒有更好。\n作者猜可能是資訊重複，或模型太記住訓練資料。我們目前能直接看到的是「這次三種最好」，還不能說原因一定是哪一個。換資料量或影片長度之後，最佳數量也可能變。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 6；§5.2。DOI: https://doi.org/10.1145/3788868。",
  "這三個例子很像人看轉播也會眼花的地方。第一個太模糊，把攻球看成側身攻球；第二個動作很像，把反手挑打跟另一種挑打搞混；第三個被擋住，把長搓看成控制球。\n大家覺得要補什麼線索比較有幫助？［等一下，再點討論按鈕。］可能要多看前後動作、看清拍面或姿態，也可能要更能處理遮擋。\n這些是我們可以嘗試的方向，不是作者已經驗證有效的解法。三個例子也不代表所有錯誤的比例，但它提醒我們：前面認錯，後面的戰術統計也可能跟著歪掉。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 7；§5.3。DOI: https://doi.org/10.1145/3788868。",
  "這張大表先別被嚇到。每一格其實只是在數：A 打了某個動作後，B 接某個動作，這種搭配出現幾次？\n發球接擺短，跟擺短接發球，順序不同，意思也不同。公式就是符合這個搭配時加一，最後把次數加起來。\n這裡的四個區塊不是球桌左前、右前那種位置區域，而是依動作方向和結果分組。另外，這張表主要看相鄰兩拍；想研究完整三拍戰術，還要另外把更長的路徑串起來。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.2，Eq. 1；Fig. 7。DOI: https://doi.org/10.1145/3788868。",
  "用一個小例子就很容易懂。假設總共有 100 次轉移，其中發球接擺短有 20 次，那就是全部裡面的 20%。\n［切換到列正規化。］如果現在只問「發球之後，對方有多常擺短」，分母就變成那 30 次發球，答案是 20 除以 30，大約 66.7%。數字沒換，問題換了，比例就換了。\n那這兩個數字是勝率嗎？都不是。要算某種打法的勝率，要把用了它之後贏的、輸的都找齊。這頁是教學數字，論文 Eq. 3 用的是前面那種全體正規化。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.2，Eq. 3；教學數值。DOI: https://doi.org/10.1145/3788868。",
  "這頁只要帶走一個提醒：先看定義，再看 Q1 到 Q4，別急著背編號。\n原文 Fig. 6 用 score 和下一拍來分組，後面的個人案例又換了標記方式。一般分析把上面兩區說成成功情境，個人案例的文字卻用回合持續、回合結束來解釋，所以不能直接混著讀。\n等一下講 Hugo 的例子，我會直接說「Hugo 得分」或「Hugo 失分」，比較不會繞暈。真要重做分析，就要回去查 score 的編碼和繪圖程式，這裡先保留原圖讓大家對照。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 6；§5.4–5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "原圖裡顏色比較明顯的格子，就是常見的搭配。作者指出，Q1、Q2 常見的是發球接擺短；Q3、Q4 則是反手動作互相接續的配對。\n但「常見」不一定就是「最好」。可能大家本來就常用，也可能跟對手和球員風格有關。像 0.206 這個數字，不能直接念成這套戰術有 20.6% 勝率。\n空白或零的格子也一樣，有些是規則上不會發生，有些只是這批資料剛好沒拍到。樣本少時要特別小心。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 8；§5.4。DOI: https://doi.org/10.1145/3788868。",
  "熵可以先想成「選擇有多分散」。如果每次幾乎都用同一兩種搭配，熵比較低；各種搭配都常用，熵就比較高。\n這四個數字來自正文，原文沒有對應圖表，所以這裡才補一張長條圖，幫大家看出差距。Q1、Q2 比較集中，Q3、Q4 比較分散；分組意思仍要連著上一頁的提醒一起看。\n但是分散不代表強，亂打也可能很分散；集中也不代表弱，拿手招式可能就是有效。這個數字是在描述分布，不是在幫球員打分數。原文沒有說清楚 log 的底數，所以這裡也沒有擅自加上 bits 單位。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Eq. 4；§5.4。DOI: https://doi.org/10.1145/3788868。",
  "現在縮小範圍，只看 Hugo Calderano。這些案例來自測試集，作者沒有把同一場拿去訓練。\n我們先認清楚誰打、誰接，再看哪些格子比較常見。像發球接擺短，以及攻球接攻球，都可以提醒我們回去看這些比賽片段。\n數字仍然是這些分組裡的占比，不是換成這種打法就會贏的機率。看圖時也別只盯著橫軸，象限一換，發起和回應的選手可能就換了。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Fig. 9；§5.5.1。DOI: https://doi.org/10.1145/3788868。",
  "這頁再往前一步，專門看怎麼結束一分。作者說，Hugo 得分的終局動作裡，Backhand Flip 占 0.25；跟他失分相關的對手動作裡，Drive 占 0.334。\n這很適合拿來找看片方向：他的反手搶攻通常出現在什麼情境？被對手攻球得分時，站位或來球品質有沒有共通點？\n但不能說「反手擰拉勝率是 25%」。我們現在只看得分或失分那一堆例子，還沒把所有嘗試都算進去。原圖標籤和部分正文也還有需要核對的地方，所以先抓這兩個能對照的值，不拿來排完整的勝率排行榜。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Figs. 9–10；§5.5.2。DOI: https://doi.org/10.1145/3788868。",
  "前面看完作者做了什麼，接下來我們換個角度：這些證據，真的有回答一開始想解決的問題嗎？先看位置。\n摘要和研究特色都強調位置資訊。可是翻到標註方法，只說是擊球當下所在的球台區域。我們不知道到底切成幾區、邊界在哪裡，別人就不容易照著同一套規則重做。\n更關鍵的是，後面的模型比較沒有展示把位置標註餵進去，也沒有比較加了位置會差多少；戰術矩陣同樣沒有按位置分開。這不是說位置一定沒用，而是這篇還沒有用實驗說明它的價值。\n想像同樣叫 Drive，站得很近和已經退到遠台，可能完全是不同情境。很自然的下一步，就是補清楚分區，再比較有沒有位置資訊時，判斷會不會改變。這裡說的是「位置標註沒有被明確使用」，不是說影片裡完全沒有位置線索。\n來源：Gong et al., PingTactics，摘要、§1、§3.2（Player Positions）、§4.1–4.2、§5。https://doi.org/10.1145/3788868。評論依提供的論文正文，未另行驗證資料檔或程式。",
  "這張圖我會分兩條讀。上面是：片段的邊界已經標好，模型負責回答「這段是什麼動作」。下面是：拿資料集標好的動作和前後關係，去數出戰術矩陣。\n所以它還沒有完整示範：丟進一段連續轉播，電腦自己找出每次擊球、判斷類別，再把預測結果接成戰術分析。標註流程雖然有模型先猜邊界，但那是製作資料時的輔助，不能當成已經做了時間定位的測試。\n戰術部分按資料集的標籤和關係做統計，正文沒有交代拿哪個分類器的測試預測來重建矩陣，也沒有給人工標籤和預測標籤的比較。因此目前不能把那張戰術圖當作模型全自動產出的效果。\n這個差別為什麼重要？假設模型常把兩種動作搞混，某個原本很少的配對就可能被算得很多。要補這一段，除了分類分數，也要看最後的矩陣、模式排序和解讀到底改變多少。\n來源：Gong et al., PingTactics，Fig. 1、§1 架構說明、§3.2 標註流程、§4.2、§5.1、§5.4–5.5。https://doi.org/10.1145/3788868。兩條流程為依文中評估整理的示意；正文未展示預測標籤驅動的端到端驗證。",
  "這一頁先請大家看原表的 Top-1 ACC。MS-TANet 是 76.93，MoViNet 是 76.17，相減只差 0.76 個百分點。表裡確實前者比較高，但我們還想知道，換個隨機種子再訓練，名次會不會交換？\n作者沒有報告多次訓練的結果、標準差、信賴區間或顯著性檢定。我們能說的是「沒有報告」，不能直接斷定作者只跑了一次；也不能反過來說兩個模型一定沒有差別。\n用一個假設例子感受一下：如果測試集有 630 筆，1 個百分點約是 6.3 筆，這個差距約是 4.8 筆，也就是大約五筆的淨差。這不是實際答對筆數，因為論文的 20% 是按比賽數切，不是按片段數切，不能直接把 3,169 乘以 20% 當成測試樣本數。\n而且兩個模型多答對五筆，不代表只有五筆預測不同；它們可能各自在不同題目上答錯。要檢驗差異，得拿到同一批片段的成對預測，並考慮同一回合、同一場的資料彼此相關。可以補多個種子的平均與波動，再按比賽分組做成對重抽樣，估計差值的區間。\n來源：Gong et al., PingTactics，Table 4、§3.3、§5 Train–Validation–Test Split Protocol。https://doi.org/10.1145/3788868。導讀計算：76.93−76.17＝0.76 個百分點；假設 n＝630 時，630×0.01＝6.3、630×0.0076＝4.788。原文未報告此處假設的測試片段數；檢定與重抽樣為後續研究建議。",
  "再來看模型本身。名字裡有 TANet，很多人第一眼會以為它是把前面那個 TANet 改良而來，其實不是。原文寫得很清楚：MS-TANet 是在 TSM 上擴充的，骨幹、段數都跟 TSM 一樣。\n更容易混淆的是，論文把基線 TANet 叫做 Temporal Attention Network，但它引用的原始論文其實是 Temporal Adaptive Module，也就是 TAM。而且那個 TANet 是全部模型裡分數最低的，58.33%。\n論文從頭到尾也沒寫 MS-TANet 的全名。從兩個模組猜，大概是 Multi-Scale Temporal Attention Network，但這只是我們的推測。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§4.1、Table 3、Table 4、References [24]、[26]。DOI: https://doi.org/10.1145/3788868。",
  "既然 MS-TANet 是主要貢獻之一，我們來檢查：照著論文能不能做出同一個模型？\n論文的四條公式全部在戰術分析，模型本身沒有公式，也沒有架構圖，說明只有兩段文字。有寫的是基礎架構和最後選三種尺度；沒寫的是每種尺度看多長、八段怎麼分給三種尺度、特徵怎麼合起來、注意力怎麼算、放在哪裡，還有訓練設定。\n這也連到前面消融表的疑問：Table 6 裡「三種尺度」那一列的數字，跟加了注意力的完整模型一模一樣。沒有架構細節，我們沒辦法確認這是筆誤還是設計如此。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3、§4.1、§5.2、Tables 3、5、6。DOI: https://doi.org/10.1145/3788868。",
  "最後一點，戰術通常不只是在看這一拍接什麼。像發球、對方擺短、自己第三拍進攻，前面的安排可能就是為了創造最後那次機會。\n但原文的矩陣每一格，只記一個相鄰動作配對。圖上框起來的擺短接攻球，不管前面是什麼開局，在這個配對統計裡都會被合在一起。同一串動作名稱，也沒有再分落點、旋轉、球員站位，或現在是不是局點。分組有得失分結果，但「這一分最後誰贏」和「當下比分壓力」是不同資訊。\n這裡有個用詞要小心：只數兩拍，還不等於作者正式假設一階馬可夫。那個假設要說的是，知道目前狀態以後，更早的歷史就不影響下一步。本文沒有檢驗這件事，而且 Eq. 3 是全部配對一起正規化，不是每一列加起來等於一的條件轉移矩陣。\n所以比較準確的評論是：它把戰術壓成兩拍配對，保留的脈絡太有限。資料鏈本身可以接得更長，接下來可以真的比較三拍、五拍，或加上位置和比分條件，看看分析會不會改變。旋轉和心理動量未標註，也是作者在結論承認的限制。\n來源：Gong et al., PingTactics，§3.2、§4.2 Eqs. 1–3、§6。https://doi.org/10.1145/3788868。三拍鏈為教學示意；條件獨立的辨析與後續比較為導讀評論。",
  "講完評論，我們把 PingTactics 放回前人的工作旁邊看。附錄提到的 P²ANet，是百度團隊做的桌球資料集，也是 PingTactics 引用的第 3 篇參考文獻。\n先看左邊這八個類別，跟 P²ANet 的 8c 版本一模一樣，連英文名稱都相同。P²ANet 還多一層：把發球拆成七種，合起來是 14 類。\n有趣的是，PingTactics 正文沒有交代這套分類是沿用來的。大家讀資料集論文時，可以順手查一下類別從哪裡來。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），Fig. 1、§3.1–3.2；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3.3、§4.2。",
  "再來看 PingTactics 自己的比較表。它把 P²ANet 的位置、前後拍都打叉，好像這些是它獨有的。\n但翻到 P²ANet 原文，它其實也標了落點、得失分、誰打的、正手還是反手。前後拍雖然沒存成欄位，但每拍都有時間，排一排就能接回去。\n［指右邊］實驗設定也很像：TSN、TSM、SlowFast、MoViNet 的骨幹、段數、輸入大小，跟 P²ANet 的表逐項相同。\n所以比較公允的說法是：PingTactics 把回合結構整理成現成欄位，並往戰術分析多走一步，而不是從零開始。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），§3.1、Table 2；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 2、Table 3。",
  "規模差多少？P²ANet 有十三萬九千多個動作片段，PingTactics 是三千一百多個，大約差四十四倍。來源上，一邊是兩百多場賽事，一邊是七位男單選手。\n不過 PingTactics 也有優勢：它是 2023 到 2025 年的比賽，P²ANet 停在 2021。要分析現在的頂尖選手，新資料比較貼近。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），§3.2、Table 1；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 1、§3.1、§3.3。",
  "這張表把幾個面向並排。右欄的「較優」是我們讀完兩篇的判斷，不是作者寫的。\nP²ANet 的強項在任務比較完整，可以在整段影片裡找擊球、做偵測；類別比較細；還有量化的標註品質，第一版抽檢約 85%，修正後約 95%。它也分開評估面向鏡頭和背對鏡頭的選手，背對的那位明顯更難。\nPingTactics 的強項在資料結構和實驗切分：前後拍和回合現成可用，畫質篩得更嚴，而且明講用整場比賽、依選手切分。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），§3–4、Table 3；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3、§5。",
  "所以哪個比較好？要先問拿來做什麼。想訓練或比較辨識模型、做時間定位，選 P²ANet，量大、類別細、品質有數字。想研究戰術序列或分析特定選手，PingTactics 的結構比較順手。\n最後留一個可以做的專題：P²ANet 本身就有時間、落點和得失分，把它串成回合，就能用大四十倍的資料，重跑 PingTactics 的象限分析，看看那些戰術結論還站不站得住。\n\n來源：Bian et al., P²ANet: A Large-Scale Benchmark for Dense Action Detection from Table Tennis Match Broadcasting Videos, arXiv:2207.12730v2（ACM 2024 正式版 DOI: https://doi.org/10.1145/3633516），§3–4；Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3–5；導讀整理。",
  "如果要真的拿去幫教練，還有幾件事想知道。第一，換成女子、業餘或沒看過的球員，還行不行？\n第二，一個格子只有幾次，可能只是巧合，能不能一起顯示樣本數和大概會波動多少？第三，如果前面的分類認錯了，戰術圖會被影響多大？\n最後才是最難的：教練照著建議練了，真的有進步嗎？這要追蹤更久，或另外設計實驗。這篇提供了一個研究起點，還沒把這幾關都驗證完。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§5.1 Generalization；§6；導讀討論。DOI: https://doi.org/10.1145/3788868。",
  "如果大家想接著做專題，我會先從這四件事查起。資料到底有多少不同片段？同一場比賽有沒有不小心進到不同組？\n接著查模型實際看幾格，以及那些 mAP 是怎麼算的。再來，把 null、得分、失分和四個區塊的定義對齊。\n最後，讓每個比例都能回查到「幾次除以幾次」，然後比較人工標註和模型預測畫出來的圖有沒有差。論文有提供 GitHub 入口，但這份導讀以 PDF 為準，還沒有把程式和資料實際重跑一遍。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§3、§4、§5；導讀整理。DOI: https://doi.org/10.1145/3788868。",
  "今天最希望大家記住的是：把單拍串起來，才開始有機會討論攻防。\nViSTec 用前一拍的關係幫助辨識；PingTactics 把前後拍和結果記進資料，讓我們能做更多比較。模型有進步，但誰最好還是得看指標。戰術圖則能幫我們找到值得回看的情境。\n剛剛四點評論也提醒我們：位置要真正用進來、辨識要接到戰術、微小差距要看不確定性，兩拍以外的脈絡也不能漏掉。\n最後丟個問題給大家：如果接著做，你會先收更多不同球員的資料、讓動作辨識更準，還是先把每種打法的成功率算清楚？為什麼？［留給大家討論；有模型問題再開附錄。］\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，§1–6；導讀總結。DOI: https://doi.org/10.1145/3788868。",
  "這張是原文 Table 4 的放大版，留著回答模型比較的問題。粗體數字就是各欄最高值，大家可以直接橫向、縱向對照。\n如果有人問哪個最好，我們先問要拿來做什麼：只要一個答案，先看 Top-1 ACC；可以人工挑候選，再看 Top-5 ACC。mAP 則要先把計算方式說清楚。\n也留意最後一欄，MS-TANet 和 ViViT 只差 0.05 個百分點。這份表沒有提供波動範圍，我們就先說這次報告的數字略高。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，Table 4。DOI: https://doi.org/10.1145/3788868。",
  "想繼續讀的話，可以照興趣挑。想了解細密的動作偵測，看 P²ANet；想知道前一拍怎麼幫助辨識，就看前面介紹的 ViSTec；想研究影片預訓練，可以追 VideoMAE V2。\n這次主要根據提供的 PingTactics 和 ViSTec 兩份 PDF。PingTactics 原圖依 CC BY 4.0 引用；新增的 ViSTec 圖來自其 Fig. 1，著作權仍屬原作者與出版方，沒有把它標成 PingTactics 的授權。\n閱讀入口：P²ANet https://doi.org/10.1145/3633516；ViSTec https://doi.org/10.1609/aaai.v38i8.28692；VideoMAE V2 https://doi.org/10.1109/CVPR52729.2023.01398。\n\n來源：Gong et al., PingTactics, ACM TOMM 22(4), Article 93 (2026)，p. 1；References [3]、[13]、[41]。DOI: https://doi.org/10.1145/3788868。",
];
export const meta: SlideMeta = { title: "PingTactics｜桌球動作辨識與戰術分析", createdAt: "2026-12-16T07:35:38.244Z" };
export default [Cover, Question, Roadmap, ViSTecConcept, ViSTecBridge, WhyDataset, Overview, Cohort, Schema, Chain, Annotation, Distribution, Taxonomy, Split, Baselines, Model, Scales, Metrics, Results, Ablation, ScaleCount, Failure, Matrix, Probability, Quadrants, Patterns, Entropy, Hugo, HugoEnd, PositionCritique, PipelineCritique, UncertaintyCritique, NameCritique, DetailCritique, ContextCritique, P2Taxonomy, P2Overlap, P2Scale, P2Dimensions, P2Verdict, Limits, Repro, Takeaways, FullResults, Reading] satisfies Page[];
