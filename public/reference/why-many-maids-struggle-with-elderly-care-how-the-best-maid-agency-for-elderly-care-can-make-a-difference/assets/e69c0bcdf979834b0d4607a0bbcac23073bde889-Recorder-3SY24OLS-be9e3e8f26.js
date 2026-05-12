import{b as he}from"/reference/why-many-maids-struggle-with-elderly-care-how-the-best-maid-agency-for-elderly-care-can-make-a-difference/assets/e69c0bcdf979834b0d4607a0bbcac23073bde889-chunk-OBBJCPO6-51bfb78099.js";import{a as fe,e as U,g as ue,h as at,j as et}from"/reference/why-many-maids-struggle-with-elderly-care-how-the-best-maid-agency-for-elderly-care-can-make-a-difference/assets/e69c0bcdf979834b0d4607a0bbcac23073bde889-chunk-TVP4XJDI-de38ecd1d1.js";import{d as rt}from"/reference/why-many-maids-struggle-with-elderly-care-how-the-best-maid-agency-for-elderly-care-can-make-a-difference/assets/e69c0bcdf979834b0d4607a0bbcac23073bde889-chunk-AOUEU7F3-610cf783ed.js";import"/reference/why-many-maids-struggle-with-elderly-care-how-the-best-maid-agency-for-elderly-care-can-make-a-difference/assets/e69c0bcdf979834b0d4607a0bbcac23073bde889-chunk-33QV3YEH-42072bd1ad.js";import{$ as r,Aa as ee,Cc as me,Dc as V,Hc as W,Qb as ie,Sb as re,Tb as ae,Ub as se,ba as J,c as E,dc as le,e as k,fa as Qt,fc as pe,ia as Ct,jd as ge,p as Yt,r as Jt,rd as Bt,sc as s,tc as tt,ub as oe,vc as ce,xa as _t,xb as ne,xc as de,ya as jt,za as te}from"/reference/why-many-maids-struggle-with-elderly-care-how-the-best-maid-agency-for-elderly-care-can-make-a-difference/assets/e69c0bcdf979834b0d4607a0bbcac23073bde889-chunk-DW2EH2PA-bde18870bd.js";var D=E(k());var X=E(k());var O,$t,Se;function ve(t,i){if(Se=new Date,t.nodeType!==Node.ELEMENT_NODE)throw new Error("Can't generate CSS selector for non-element node type.");if(t.tagName.toLowerCase()==="html")return"html";let n={root:document.body,idName:e=>!0,className:e=>!0,tagName:e=>!0,attr:(e,a)=>!1,seedMinLength:1,optimizedMinLength:2,threshold:1e3,maxNumberOfTries:1e4,timeoutMs:void 0};O={...n,...i},$t=Ye(O.root,n);let o=Tt(t,"all",()=>Tt(t,"two",()=>Tt(t,"one",()=>Tt(t,"none"))));if(o){let e=Pe(Ie(o,t));return e.length>0&&(o=e[0]),wt(o)}else throw new Error("Selector was not found.")}function Ye(t,i){return t.nodeType===Node.DOCUMENT_NODE?t:t===i.root?t.ownerDocument:t}function Tt(t,i,n){let o=null,e=[],a=t,d=0;for(;a;){let p=new Date().getTime()-Se.getTime();if(O.timeoutMs!==void 0&&p>O.timeoutMs)throw new Error(`Timeout: Can't find a unique selector after ${p}ms`);let m=It(Je(a))||It(...Qe(a))||It(...je(a))||It(to(a))||[xe()],h=eo(a);if(i=="all")h&&(m=m.concat(m.filter(zt).map(g=>Pt(g,h))));else if(i=="two")m=m.slice(0,1),h&&(m=m.concat(m.filter(zt).map(g=>Pt(g,h))));else if(i=="one"){let[g]=m=m.slice(0,1);h&&zt(g)&&(m=[Pt(g,h)])}else i=="none"&&(m=[xe()],h&&(m=[Pt(m[0],h)]));for(let g of m)g.level=d;if(e.push(m),e.length>=O.seedMinLength&&(o=be(e,n),o))break;a=a.parentElement,d++}return o||(o=be(e,n)),!o&&n?n():o}function be(t,i){let n=Pe(Te(t));if(n.length>O.threshold)return i?i():null;for(let o of n)if(Ce(o))return o;return null}function wt(t){let i=t[0],n=i.name;for(let o=1;o<t.length;o++){let e=t[o].level||0;i.level===e-1?n=`${t[o].name} > ${n}`:n=`${t[o].name} ${n}`,i=t[o]}return n}function ye(t){return t.map(i=>i.penalty).reduce((i,n)=>i+n,0)}function Ce(t){let i=wt(t);switch($t.querySelectorAll(i).length){case 0:throw new Error(`Can't select any node with this selector: ${i}`);case 1:return!0;default:return!1}}function Je(t){let i=t.getAttribute("id");return i&&O.idName(i)?{name:"#"+CSS.escape(i),penalty:0}:null}function Qe(t){return Array.from(t.attributes).filter(n=>O.attr(n.name,n.value)).map(n=>({name:`[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`,penalty:.5}))}function je(t){return Array.from(t.classList).filter(O.className).map(n=>({name:"."+CSS.escape(n),penalty:1}))}function to(t){let i=t.tagName.toLowerCase();return O.tagName(i)?{name:i,penalty:2}:null}function xe(){return{name:"*",penalty:3}}function eo(t){let i=t.parentNode;if(!i)return null;let n=i.firstChild;if(!n)return null;let o=0;for(;n&&(n.nodeType===Node.ELEMENT_NODE&&o++,n!==t);)n=n.nextSibling;return o}function Pt(t,i){return{name:t.name+`:nth-child(${i})`,penalty:t.penalty+1}}function zt(t){return t.name!=="html"&&!t.name.startsWith("#")}function It(...t){let i=t.filter(oo);return i.length>0?i:null}function oo(t){return t!=null}function*Te(t,i=[]){if(t.length>0)for(let n of t[0])yield*Te(t.slice(1,t.length),i.concat(n));else yield i}function Pe(t){return[...t].sort((i,n)=>ye(i)-ye(n))}function*Ie(t,i,n={counter:0,visited:new Map}){if(t.length>2&&t.length>O.optimizedMinLength)for(let o=1;o<t.length-1;o++){if(n.counter>O.maxNumberOfTries)return;n.counter+=1;let e=[...t];e.splice(o,1);let a=wt(e);if(n.visited.has(a))return;Ce(e)&&no(e,i)&&(yield e,n.visited.set(a,!0),yield*Ie(e,i,n))}}function no(t,i){return $t.querySelector(wt(t))===i}var Ft=E(k());var io=s.div`
  top: ${t=>t.top}px;
  left: ${t=>t.left}px;
  display: ${t=>t.display};
  position: fixed;
  z-index: ${Ct.Z_INDEX_MAX.toString()};
  pointer-events: none;

  display: flex;
  flex-direction: column;
  align-items: center;
`,ro=s.div`
  outline: 1px solid #1e61f0;
  background: rgba(30, 97, 240, 0.3);
  transition: all 100ms ease-in-out;
  width: ${t=>t.width}px;
  height: ${t=>t.height}px;
`,At=100,ao=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${At}px;
  width: 350px;
  overflow: auto;
  padding: 0 8px;
  border-radius: 4px;
  background-color: #1e61f0;
  color: #fff;
  font-size: 12px;
  font-weight: 500;

  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  ${t=>t.positionStyles}
`,so=t=>{if(!t)return;let i=200;return t.length<=i?t:`${t.substring(0,i)}...]`},lo=(t,i,n,o)=>{let a=document.documentElement.scrollTop||document.body.scrollTop,d=a+window.innerHeight,p=t+i;return p+100+a<d?"top: calc(100% + 8px);":t>=100?`top: calc(-${At}px - 8px);`:p>window.innerHeight?`
      position: fixed;
      bottom: ${At+8}px;
      left: ${n+o/2}px;
      transform: translateX(-50%);
    `:`
    bottom: ${At+8}px;
  `},we=({selector:t,top:i,left:n,display:o,width:e,height:a})=>{let d=so(t),p=lo(i,a,n,e);return Ft.default.createElement(io,{top:i,left:n,display:o},Ft.default.createElement(ro,{width:e,height:a}),d&&Ft.default.createElement(ao,{positionStyles:p},d))};var po=s.div`
  box-sizing: border-box;
  position: fixed;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 500px;
  padding: 12px 16px;
  border-radius: 100px;
  background-color: #0a0a0f;
  color: #fff;
  text-align: center;
  pointer-events: none;
  z-index: 2147483647;

  visibility: ${({hide:t})=>t?"hidden":"visible"};
`,co=(t,{clientX:i,clientY:n})=>{if(t){let{width:o,height:e,top:a,left:d}=t.getBoundingClientRect(),p=d+o,m=a+e;return n<=m&&n>=a&&i<=p&&i>=d}return!1},mo=()=>['[id^="engagement-nudge-container"]',".rc-dialog-root",'[data-testid="engagement-nudge-mask"]','[data-testid="engagement-nudge-mask-inner"]'].map(i=>{let n=document.querySelector(i);if(n instanceof HTMLElement){let o=n.style.display;return{element:n,originalDisplay:o===""?"unset":o}}return null}).filter(i=>!!i),go=t=>{t.forEach(({element:i})=>{i.style.display="none"})},Fe="[0-9]",Ht="[a-zA-Z]",fo=new RegExp(`sc-(${Fe}|${Ht}){6,}.${Ht}{6}`),uo=new RegExp(`css-(${Fe}|${Ht}){6,}`),ho=/^[a-zA-Z]{3,}\d{2,}[-_a-zA-Z\d]*$|^[a-zA-Z]{2,}[-_]\d{2,}[-_a-zA-Z\d]*$/,bo=t=>{let i=e=>{let a=/^(radix-|react-|ng-|vue-|ui-|bs-|mui-).*$/;return!e.match(a)},n=e=>!ho.test(e)&&!fo.test(e)&&!uo.test(e),o=e=>["aria-label","name","role","data-testid","data-test-id","title"].includes(e);return ve(t,{root:document.body,idName:i,className:n,attr:o,seedMinLength:1,optimizedMinLength:2,threshold:1e3,maxNumberOfTries:1e4,timeoutMs:void 0})},yo=t=>{var n;let i=(n=t.textContent)==null?void 0:n.trim().replace(/\n\s+/g," ");return i&&i.length>150?i.slice(0,150):i},Gt=class extends X.Component{constructor(n){super(n);this.stealFocus=()=>{let n=document.getElementById("engagement-recorder-mask");this.focusElement=document.createElement("div"),this.focusElement.style.position="fixed",this.focusElement.tabIndex=-1,n&&(n.appendChild(this.focusElement),this.focusElement.focus())};this.removeFocusElement=()=>{let n=document.getElementById("engagement-recorder-mask");this.focusElement&&n&&n.removeChild(this.focusElement)};this.setupWrapperOnMount=()=>{document.body.appendChild(this.state.recorderMask)};this.componentDidMount=()=>{this.setupWrapperOnMount(),this.stealFocus(),document.addEventListener("pointerdown",this.disableEvents,!0),document.addEventListener("click",this.disableEvents,!0),document.addEventListener("mouseover",this.onMouseOverElement),document.addEventListener("pointerdown",this.onMouseDownElement,!0),document.addEventListener("keydown",this.handleKeydown),document.addEventListener("mousemove",this.toggleInfoDisplay)};this.componentWillUnmount=()=>{this.removeFocusElement(),document.removeEventListener("mouseover",this.onMouseOverElement),document.removeEventListener("pointerdown",this.onMouseDownElement,!0),document.removeEventListener("keydown",this.handleKeydown),document.removeEventListener("mousemove",this.toggleInfoDisplay),setTimeout(()=>{document.removeEventListener("pointerdown",this.disableEvents,!0),document.removeEventListener("click",this.disableEvents,!0)},500),document.body.removeChild(this.state.recorderMask)};this.cancel=()=>{this.setState({mask:{...this.state.mask,display:"none"}}),this.setState({selectors:[],isFindingCSS:!1}),this.state.nudges.forEach(({element:n,originalDisplay:o})=>{n.style.display=o}),this.props.onSave([])};this.finish=()=>{this.setState({mask:{...this.state.mask,display:"none"}}),this.setState({isFindingCSS:!1})};this.save=()=>{this.state.nudges.forEach(({element:n,originalDisplay:o})=>{n.style.display=o}),this.setState({mask:{...this.state.mask,display:"none"}}),this.setState({isFindingCSS:!1}),this.props.onSave(this.state.selectors)};this.start=()=>{this.setState({isFindingCSS:!0})};this.disableEvents=n=>{n.altKey||(n.stopPropagation(),n.preventDefault())};this.handleKeydown=n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),this.cancel())};this.moveMaskOverElement=(n,o)=>{let e=n.getBoundingClientRect().top,a=n.getBoundingClientRect().left,d=n.offsetWidth,p=n.offsetHeight;this.setState({mask:{...this.state.mask,display:"block",top:e,left:a,width:d,height:p,selector:o}})};this.onMouseOverElement=n=>{if(this.state.isFindingCSS){let o=n.target;if(o instanceof HTMLElement){if(this.ignoreElement(o))return;let e=this.getSelector(o);this.moveMaskOverElement(o,e==null?void 0:e.selector)}}};this.onMouseDownElement=n=>{if(!n.altKey&&this.state.isFindingCSS){let o=n.target;if(o instanceof Element){if(this.ignoreElement(o)||this.ignoreElement(o))return;let e=this.getSelector(o)||{selector:"html",tag:o.tagName,text:"",attributes:{}};this.setState(a=>({selectors:this.props.singleStep?[e]:[...a.selectors,e]}),()=>{this.save()})}this.setState({mask:{...this.state.mask,display:"none"}}),n.preventDefault(),n.stopPropagation()}};this.toggleInfoDisplay=n=>{let o=document.getElementById("engagement-recorder-message"),e=co(o,n);e&&!this.state.hideInfo?this.setState({...this.state,hideInfo:!0}):!e&&this.state.hideInfo&&this.setState({...this.state,hideInfo:!1})};this.ignoreElement=n=>{let o=document.getElementById("engagement-recorder-message");if(o&&o.contains(n))return!0;let e=document.getElementById("engagement-wrapper");return e&&e.contains(n)};this.focusElement=void 0;let o=mo();go(o);let e=document.createElement("div");e.setAttribute("id","engagement-recorder-mask"),this.state={isFindingCSS:!0,selectors:n.selectors,nudges:o,recorderMask:e,hideInfo:!1,mask:{top:0,left:0,width:0,height:0,display:"none",selector:void 0}}}componentDidUpdate(n,o){this.arraysEqual(n.selectors,this.props.selectors)||this.setState({selectors:this.props.selectors})}getSelector(n){if(n instanceof Element){if(this.ignoreElement(n)||this.ignoreElement(n))return;let o=bo(n),e=yo(n)||"";return{selector:o,text:e,tag:n.tagName,attributes:{}}}}arraysEqual(n,o){if(n===o)return!0;if(n==null||o==null||n.length!==o.length)return!1;for(let e=0;e<n.length;++e)if(n[e]!==o[e])return!1;return!0}render(){return X.createElement(X.Fragment,null,X.createElement(po,{id:"engagement-recorder-message",hide:this.state.hideInfo},"Choose a target element or press ",X.createElement("b",null,"ESC")," to cancel"),X.createElement(we,{...this.state.mask}))}},Ae=Gt;var I=E(k());var T=E(k());var Ee=`This selector could be fragile and may not be reliably available.
Please consider using a more specific one (such as a unique id).`,ke="This selector doesn't match any element on the page.",Me="Selector matches an element on this page.",Oe="[0-9]",Vt="[a-zA-Z]",xo=new RegExp(`sc-(${Oe}|${Vt}){6,}.${Vt}{6}`),So=new RegExp(`css-(${Oe}|${Vt}){6,}`),De=t=>!!(/:nth-/.test(t)||xo.test(t)||So.test(t)),Le=t=>t==="formFactor.anchor",ut=t=>{if(!t.trim())return!1;try{return document.querySelector(t)!==null}catch(i){return!1}};var vo=s.input`
  font-size: 12px;
  font-family: monospace;
  width: 180px;
  height: 32px;
  color: #797c85;
  border: 1px solid #babbc0;
  border-radius: 4px;
  background: #fff;
  outline: none;
  padding: 0 8px;
  box-sizing: border-box;

  &:hover {
    border-color: #8e9198;
  }

  &:focus {
    color: #0d0e10;
    border-color: #1e61f0;
  }

  &::placeholder {
    color: #babbc0;
  }
`,Co=s.span`
  color: #dfdfe2;
  margin: 0 4px;
`,Wt=s.span`
  margin-left: 6px;
  color: ${({color:t})=>t!=null?t:"#f59e0b"};
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,To=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Po=s.span`
  display: flex;
  align-items: center;
  margin-left: -4px;
`,Io=s.span`
  display: flex;
  align-items: center;
`,wo=s.button`
  align-items: center;
  cursor: pointer;
  display: flex;
  height: 32px;
  padding: 8px 12px;
  border-radius: 4px;
  box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.08), 0px 1px 1px 0px rgba(0, 0, 0, 0.03);
  border: 1px solid #babbc0;
  background: #fff;
  color: #797c85;

  &:hover {
    border: 1px #8e9198 solid;
  }

  &:focus {
    box-shadow: '0px -1px 3px 0px rgba(0, 0, 0, 0.08) inset, 0px -1px 1px 0px rgba(0, 0, 0, 0.03) inset, 0px 0px 0px 3px rgba(39, 84, 238, 0.16)';
  }
`,Re=({selector:t,onChange:i,onStartRecorder:n,toolbarPosition:o})=>{let e=!!(t!=null&&t.trim()),a=e&&ut(t),d=e&&a&&De(t),p=e&&a&&!d;return T.default.createElement(T.default.Fragment,null,T.default.createElement(U,{content:"Change target",placement:o==="bottom"?"top":"bottom"},T.default.createElement(wo,{"data-testid":"engagement-toolbar-start-recorder",onClick:n},T.default.createElement(ge,null))),T.default.createElement(Po,null,T.default.createElement(Co,null,"|"),T.default.createElement(U,{content:e?T.default.createElement(To,null,T.default.createElement("div",null,t),!a&&T.default.createElement("div",{style:{color:"#ef4444"}},ke),d&&T.default.createElement("div",{style:{color:"#f59e0b"}},Ee),p&&T.default.createElement("div",{style:{color:"#22c55e"}},Me)):"Click the target icon to select an element",maxWidth:"400px",placement:o==="bottom"?"top":"bottom"},T.default.createElement(Io,null,T.default.createElement(vo,{type:"text",value:t!=null?t:"",onChange:m=>i==null?void 0:i(m.target.value),placeholder:"Enter selector...","data-testid":"engagement-toolbar-selector-input",style:e&&!a?{borderColor:"#ef4444"}:void 0}),e&&!a&&T.default.createElement(Wt,{color:"#ef4444"},T.default.createElement(Bt,null)),d&&T.default.createElement(Wt,{color:"#f59e0b"},T.default.createElement(Bt,null)),p&&T.default.createElement(Wt,{color:"#22c55e"},T.default.createElement(me,null))))))};var Et=E(k());var Fo=`
  .engagement-recorder-section-tooltip.engagement-recorder-section-tooltip-zoom-enter,
  .engagement-recorder-section-tooltip.engagement-recorder-section-tooltip-zoom-leave {
    display: block;
  }
  .engagement-recorder-section-tooltip-zoom-enter,
  .engagement-recorder-section-tooltip-zoom-appear {
    opacity: 0;
    animation-duration: 0.2s;
    animation-fill-mode: both;
    animation-timing-function: cubic-bezier(0.18, 0.89, 0.32, 1.28);
    animation-play-state: paused;
  }
  .engagement-recorder-section-tooltip-zoom-leave {
    animation-duration: 0.15s;
    animation-fill-mode: both;
    animation-timing-function: cubic-bezier(0.6, -0.3, 0.74, 0.05);
    animation-play-state: paused;
  }
  .engagement-recorder-section-tooltip-zoom-enter.engagement-recorder-section-tooltip-zoom-enter-active,
  .engagement-recorder-section-tooltip-zoom-appear.engagement-recorder-section-tooltip-zoom-appear-active {
    animation-name: rcSectionTooltipZoomIn;
    animation-play-state: running;
  }
  .engagement-recorder-section-tooltip-zoom-leave.engagement-recorder-section-tooltip-zoom-leave-active {
    animation-name: rcSectionTooltipZoomOut;
    animation-play-state: running;
  }
  @keyframes rcSectionTooltipZoomIn {
    0% {
      opacity: 0;
      transform-origin: 50% 50%;
      transform: scale(0.95, 0.95);
    }
    100% {
      opacity: 1;
      transform-origin: 50% 50%;
      transform: scale(1, 1);
    }
  }
  @keyframes rcSectionTooltipZoomOut {
    0% {
      opacity: 1;
      transform-origin: 50% 50%;
      transform: scale(1, 1);
    }
    100% {
      opacity: 0;
      transform-origin: 50% 50%;
      transform: scale(0.95, 0.95);
    }
  }
  .engagement-recorder-section-tooltip {
    position: fixed;
    z-index: 1070;
    display: block;
    visibility: visible;
    padding: 8px 0;
  }
  .engagement-recorder-section-tooltip svg {
    fill: none;
  }
  .engagement-recorder-section-tooltip-hidden {
    display: none;
  }
  .engagement-recorder-section-tooltip-inner > span {
    color: inherit;
  }
`,Ao=s.button`
  display: flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  padding: 0 12px;
  border-radius: 4px;
  border: none;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  font-weight: 400;
  color: #3f424a;
  transition: background-color 0.15s ease;

  &:hover {
    background: #e5e5e7;
  }

  &:focus {
    outline: none;
    box-shadow: 0px 0px 0px 2px rgba(39, 84, 238, 0.16);
  }
`,Eo=s.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 280px;
  max-width: 360px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #dfdfe2;
  background: #fff;
  box-shadow: 0px 5px 12px 0px rgba(0, 0, 0, 0.16), 0px 1px 1px 0px rgba(0, 0, 0, 0.25);
  font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
`,ht=({label:t,toolbarPosition:i,children:n,testId:o})=>{var f;let{instanceName:e}=he(),a=Yt(e),[d,p]=Et.default.useState(!1),m=i==="bottom"?"topLeft":"bottomLeft",h=o!=null?o:`engagement-toolbar-section-${t.toLowerCase()}`,g=r(Ao,{onClick:()=>p(!d),"data-testid":h},t,d?r(W,{width:16,height:16,color:"#797C85"}):r(V,{width:16,height:16,color:"#797C85"}));return r(Et.Fragment,null,r("style",{nonce:(f=a==null?void 0:a[Jt])==null?void 0:f.nonce},Fo),r(fe,{containerId:"engagement-nudges-rc-tooltip-container",placement:m,prefixCls:"engagement-recorder-section-tooltip",trigger:["click"],visible:d,onVisibleChange:p,overlay:r(Eo,{onClick:y=>y.stopPropagation()},n)},r("div",{style:{display:"inline-flex"}},g)))};var fn=E(k());var st=E(k());var ko=["strict","fallback","selector_only"],Ne={fallback:"Fallback",strict:"Strict",selector_only:"Selector only"},_e={fallback:"Match selector, fall back to text if not found",strict:"Match both selector and text exactly",selector_only:"Match selector only, ignore text"},Mo=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Oo=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,Do=s.div`
  && {
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 1;
    color: #0d0e10;
  }
`,Lo=s.span`
  display: block;
  width: 100%;
`,kt=({value:t,onChange:i,toolbarPosition:n,disabledStrategies:o,strategyDisabledReasons:e})=>{let[a,d]=(0,st.useState)(!1),p=(0,st.useRef)(null),m=n==="bottom"?"top":"bottom",h=f=>{o!=null&&o[f]||(i(f),d(!1))},g=r(Do,null,r("span",null,Ne[t]),a?r(W,{width:16,height:16,color:"#797C85"}):r(V,{width:16,height:16,color:"#797C85"}));return r(Mo,null,r(Oo,null,"Element Matching Strategy"),r(et,{isOpen:a,onToggle:()=>d(!a),position:n==="bottom"?"top":"bottom",trigger:g,selectedItemRef:p,variant:"secondary",portalToId:"engagement-nudges-rc-tooltip-container","data-testid":"engagement-toolbar-strategy-dropdown"},ko.map(f=>{var c;let y=!!(o!=null&&o[f]),x=y&&(c=e==null?void 0:e[f])!=null?c:_e[f],L=r(at,{type:"button",title:x,visuallyDisabled:y,onClick:()=>h(f),isSelected:f===t,ref:f===t?p:void 0,"data-testid":`engagement-toolbar-strategy-${f}`},Ne[f]);return r(st.Fragment,{key:f},y?r(U,{content:x,placement:m},r(Lo,null,L)):L)})))};var Ro=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,No=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,_o=J`
  height: 32px;
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid #babbc0;
  background: #fff;
  font-size: 14px;
  font-family: inherit;
  color: #0d0e10;
  width: 100%;
  box-sizing: border-box;

  &:hover:not(:disabled) {
    border-color: #8e9198;
  }

  &:focus {
    outline: none;
    border-color: #1e61f0;
    box-shadow: 0px 0px 0px 3px rgba(39, 84, 238, 0.16);
  }

  &:disabled {
    background: #f3f3f4;
    color: #797c85;
    cursor: not-allowed;
  }

  &::placeholder {
    color: #babbc0;
  }
`,Mt=({label:t,value:i,onChange:n,placeholder:o,disabled:e,disabledReason:a,testId:d})=>{let p=d!=null?d:`engagement-toolbar-${t.toLowerCase().replace(/\s+/g,"-")}`;return r(Ro,null,r(No,null,t),r("input",{css:_o,type:"text",value:i,onChange:m=>n(m.target.value),placeholder:o,disabled:e,title:e?a:void 0,"data-testid":p}))};var Bo=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,zo=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,$o=s.div`
  display: flex;
  border-radius: 4px;
  border: 1px solid #babbc0;
  overflow: hidden;
`,Xt=s.button`
  && {
    flex: 1;
    padding: 6px 12px;
    border: none;
    background: ${({isActive:t})=>t?"#1e61f0":"#fff"};
    color: ${({isActive:t})=>t?"#fff":"#0d0e10"};
    font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 1;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  &:hover:not(:disabled) {
    background: ${({isActive:t})=>t?"#558df7":"#f3f3f4"};
  }

  &:not(:last-child) {
    border-right: 1px solid #babbc0;
  }
`,Ho=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Go=J`
  flex: 1;
  padding: 6px 12px;
  border-radius: 4px;
  border: 1px solid #babbc0;
  background: #fff;
  font-size: 14px;
  font-family: inherit;
  line-height: 1;
  color: #0d0e10;
  box-sizing: border-box;

  &:hover {
    border-color: #8e9198;
  }

  &:focus {
    outline: none;
    border-color: #1e61f0;
    box-shadow: 0px 0px 0px 3px rgba(39, 84, 238, 0.16);
  }

  /* Hide spinner buttons */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  -moz-appearance: textfield;
`,Vo=s.span`
  font-size: 14px;
  line-height: 1;
  color: #797c85;
`,bt=({label:t,value:i,onChange:n,testIdPrefix:o})=>{let e=o!=null?o:`engagement-toolbar-${t.toLowerCase()}`,a=p=>{var m;n({type:p,value:p==="fixed"?(m=i.value)!=null?m:300:void 0})},d=p=>{n({...i,value:p===""?void 0:parseInt(p,10)})};return r(Bo,null,r(zo,null,t),r($o,null,r(Xt,{isActive:i.type==="auto",onClick:()=>a("auto"),"data-testid":`${e}-auto`},"Auto"),r(Xt,{isActive:i.type==="fixed",onClick:()=>a("fixed"),"data-testid":`${e}-fixed`},"Fixed"),r(Xt,{isActive:i.type==="full",onClick:()=>a("full"),"data-testid":`${e}-full`},"Full")),i.type==="fixed"&&r(Ho,null,r("input",{css:Go,type:"number",value:i.value==null?"":i.value,onChange:p=>d(p.target.value),placeholder:"300",min:0,"data-testid":`${e}-value`}),r(Vo,null,"px")))};var Wo=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Uo=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,Xo=s.div`
  display: flex;
  border-radius: 4px;
  border: 1px solid #babbc0;
  overflow: hidden;
`,Zo=s.button`
  && {
    flex: 1;
    padding: 6px 12px;
    border: none;
    background: ${({isActive:t})=>t?"#1e61f0":"#fff"};
    color: ${({isActive:t})=>t?"#fff":"#0d0e10"};
    font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 1;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  &:hover:not(:disabled) {
    background: ${({isActive:t})=>t?"#558df7":"#f3f3f4"};
  }

  &:not(:last-child) {
    border-right: 1px solid #babbc0;
  }
`,qo=[{value:"start",label:"Left"},{value:"center",label:"Center"},{value:"end",label:"Right"}],Ot=({value:t,onChange:i})=>r(Wo,null,r(Uo,null,"Alignment"),r(Xo,null,qo.map(n=>r(Zo,{key:n.value,isActive:t===n.value,onClick:()=>i(n.value),"data-testid":`engagement-toolbar-alignment-${n.value}`},n.label))));var lt=E(k());var Zt=E(k());var Si=s.button`
  display: block;
  width: 100%;
  padding: 8px 12px;
  text-align: left;
  background: ${t=>t.isSelected?"#F3F3F4":"white"};
  border: none;
  cursor: pointer;
  font: inherit;
  color: #0d0e10;
  font-size: 14px;
  white-space: nowrap;

  &:hover,
  &:focus {
    background: #f3f3f4;
  }
`,yt={card:{options:ee.types.map(t=>t.value),labels:{prepend:"Prepend to children (first child)",append:"Append to children (last child)",replace:"Replace element",before:"Before element",after:"After element"}},pin:{options:te.types.map(t=>t.value),labels:{auto:"Auto-position",top:"Top of target",bottom:"Bottom of target",left:"Left of target",right:"Right of target"}},tooltip:{options:["left","right"],labels:{left:"Left of target",right:"Right of target",inline_left:"Inline left",inline_right:"Inline right"}},banner:{options:jt.types.map(t=>t.value),labels:{top:"Top",bottom:"Bottom"}},modal:{options:_t.types.map(t=>t.value),labels:{"top-left":"Top left","top-center":"Top center","top-right":"Top right","bottom-left":"Bottom left","bottom-center":"Bottom center","bottom-right":"Bottom right","left-center":"Left center","right-center":"Right center",center:"Center"}},popover:{options:_t.types.map(t=>t.value),labels:{"top-left":"Top left","top-center":"Top center","top-right":"Top right","bottom-left":"Bottom left","bottom-center":"Bottom center","bottom-right":"Bottom right","left-center":"Left center","right-center":"Right center",center:"Center"}},checklist:{options:["bottomRight","bottomLeft"],labels:{bottomRight:"Bottom right",bottomLeft:"Bottom left"}}};var Ko=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,Yo=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,Jo=s.div`
  && {
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 1;
    color: #0d0e10;
  }
`,Qo=s.span`
  display: block;
  width: 100%;
`,xt=({formFactorType:t,position:i,onPositionChange:n,toolbarPosition:o,disabledPositions:e,positionDisabledReasons:a})=>{var c;let[d,p]=(0,lt.useState)(!1),m=(0,lt.useRef)(null),h=yt[t],g=h.options,f=h.labels,y=o==="bottom"?"top":"bottom",x=C=>{e!=null&&e[C]||(n(C),p(!1))},L=r(Jo,null,r("span",null,(c=f[i])!=null?c:i),d?r(W,{width:16,height:16,color:"#797C85"}):r(V,{width:16,height:16,color:"#797C85"}));return r(Ko,null,r(Yo,null,"Position"),r(et,{isOpen:d,onToggle:()=>p(!d),position:o==="bottom"?"top":"bottom",trigger:L,selectedItemRef:m,variant:"secondary",portalToId:"engagement-nudges-rc-tooltip-container"},g.map(C=>{var N;let F=!!(e!=null&&e[C]),z=F&&(N=a==null?void 0:a[C])!=null?N:f[C],R=r(at,{type:"button",visuallyDisabled:F,onClick:()=>x(C),isSelected:C===i,ref:C===i?m:void 0,"data-testid":`engagement-toolbar-position-${C}`},f[C]);return r(lt.Fragment,{key:C},F?r(U,{content:z,placement:y},r(Qo,null,R)):R)})))};var jo=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,tn=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,en=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Be=s.div`
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
`,ze=s.span`
  position: absolute;
  left: 8px;
  font-size: 14px;
  color: #797c85;
  pointer-events: none;
`,$e=J`
  width: 100%;
  height: 32px;
  padding: 8px 28px 8px 28px;
  border-radius: 4px;
  border: 1px solid #babbc0;
  background: #fff;
  font-size: 14px;
  font-family: inherit;
  color: #0d0e10;
  box-sizing: border-box;

  &:hover {
    border-color: #8e9198;
  }

  &:focus {
    outline: none;
    border-color: #1e61f0;
    box-shadow: 0px 0px 0px 3px rgba(39, 84, 238, 0.16);
  }

  /* Hide spinner buttons */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  -moz-appearance: textfield;
`,He=s.span`
  position: absolute;
  right: 8px;
  font-size: 14px;
  color: #797c85;
  pointer-events: none;
`,Dt=({label:t,value:i,onChange:n})=>r(jo,null,r(tn,null,t),r(en,null,r(Be,null,r(ze,null,"\u2194"),r("input",{css:$e,type:"number",value:i.x==="0"?"":i.x,onChange:o=>n({x:o.target.value||"0",y:i.y}),placeholder:"0","data-testid":"engagement-toolbar-offset-x"}),r(He,null,"px")),r(Be,null,r(ze,null,"\u2195"),r("input",{css:$e,type:"number",value:i.y==="0"?"":i.y,onChange:o=>n({x:i.x,y:o.target.value||"0"}),placeholder:"0","data-testid":"engagement-toolbar-offset-y"}),r(He,null,"px"))));var Lt=E(k());var on=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,nn=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,rn=s.div`
  && {
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 1;
    color: #0d0e10;
  }
`,an=["left","center","right"],sn=["top","center","bottom"],Ge={left:"Left",center:"Center",right:"Right",top:"Top",bottom:"Bottom"},ln=t=>t==="top"||t==="bottom"?an:sn,qt=({position:t,alignment:i,onAlignmentChange:n,toolbarPosition:o})=>{let[e,a]=(0,Lt.useState)(!1),d=(0,Lt.useRef)(null),p=ln(t),m=g=>{n(g),a(!1)},h=r(rn,null,r("span",null,Ge[i]),e?r(W,{width:16,height:16,color:"#797C85"}):r(V,{width:16,height:16,color:"#797C85"}));return r(on,null,r(nn,null,"Alignment"),r(et,{isOpen:e,onToggle:()=>a(!e),position:o==="bottom"?"top":"bottom",trigger:h,selectedItemRef:d,variant:"secondary",portalToId:"engagement-nudges-rc-tooltip-container"},p.map(g=>r(at,{key:g,onClick:()=>m(g),isSelected:g===i,ref:g===i?d:void 0,"data-testid":`engagement-toolbar-pin-alignment-${g}`},Ge[g]))))};var pn=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,cn=s.label`
  font-size: 12px;
  font-weight: 500;
  color: #797c85;
`,dn=s.div`
  display: grid;
  grid-template-areas:
    '.    top    .'
    'left center right'
    '.    bottom .';
  grid-template-columns: auto 1fr auto;
  gap: 2px;
  align-items: center;
  justify-items: center;
  background: #f5f6f7;
  border-radius: 6px;
  padding: 6px;
`,mn=s.div`
  grid-area: center;
  width: 100%;
  height: 28px;
  border: 1.5px dashed #babbc0;
  border-radius: 4px;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #797c85;
  user-select: none;
`,gn=J`
  width: 48px;
  padding: 2px 4px;
  border-radius: 3px;
  border: none;
  background: transparent;
  font-size: 11px;
  font-family: inherit;
  color: #0d0e10;
  box-sizing: border-box;
  text-align: center;

  &:hover {
    background: #e8e9eb;
  }

  &:focus {
    outline: none;
    background: #fff;
    box-shadow: 0px 0px 0px 1px #1e61f0;
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  -moz-appearance: textfield;
`,Rt=({value:t,onChange:i})=>{let n=(e,a)=>{i({...t,[e]:a})},o=e=>r("div",{key:e,style:{gridArea:e,display:"flex",justifyContent:"center"}},r("input",{css:gn,type:"number",value:t[e]===0?"":t[e],onChange:a=>n(e,a.target.value===""?0:parseInt(a.target.value,10)),placeholder:"0","data-testid":`engagement-toolbar-margin-${e}`}));return r(pn,null,r(cn,null,"Margin (px)"),r(dn,null,o("top"),o("left"),r(mn,null,"Card embed"),o("right"),o("bottom")))};var nr=s.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ir=s.hr`
  width: 100%;
  border: none;
  border-top: 1px solid #dfdfe2;
  margin: 0;
`;var un=E(k());var pr=s.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,cr=s.div`
  height: 1px;
  background: #dfdfe2;
`;var ct=E(k());var hn=s.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,pt=s.hr`
  width: 100%;
  border: none;
  border-top: 1px solid #dfdfe2;
  margin: 0;
`,bn=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ve="Replace removes element content, so strict text matching cannot work on later steps. Change the matching strategy, if you want to use replace.",Kt=({state:t,handlers:i,derived:n})=>{let{strategy:o,text:e,position:a,width:d,height:p,alignment:m,margin:h,offset:g,markerPosition:f,pinAlignment:y,toolbarPosition:x}=t,{updateStrategy:L,updateText:c,updatePosition:C,updateWidth:F,updateHeight:z,updateAlignment:R,updateMargin:N,updateOffset:Z,updateMarkerPosition:q,updatePinAlignment:$}=i,{formFactorType:b,supportsPosition:M,supportsCardSettings:ot,supportsOffset:nt,supportsMarkerPosition:it,supportsPinAlignment:dt}=n,Q=b==="card"||b==="pin"||b==="tooltip",l=o!=="selector_only",u=M&&b&&b in yt,A=d.type!=="full";return r(ht,{label:"Advanced",toolbarPosition:x},r(hn,null,Q&&r(ct.default.Fragment,null,r(kt,{value:o,onChange:L,toolbarPosition:x,disabledStrategies:b==="card"&&a==="replace"?{strict:!0}:void 0,strategyDisabledReasons:b==="card"&&a==="replace"?{strict:Ve}:void 0}),l&&r(Mt,{label:"Inner text",value:e,onChange:c,placeholder:"Element text content"})),u&&r(ct.default.Fragment,null,Q&&r(pt,null),r(xt,{formFactorType:b,position:a,onPositionChange:C,toolbarPosition:x,disabledPositions:b==="card"&&o==="strict"?{replace:!0}:void 0,positionDisabledReasons:b==="card"&&o==="strict"?{replace:Ve}:void 0})),dt&&a!=="auto"&&r(qt,{position:a,alignment:y,onAlignmentChange:$,toolbarPosition:x}),ot&&r(ct.default.Fragment,null,r(pt,null),r(bn,null,r(bt,{label:"Width",value:d,onChange:F}),A&&r(Ot,{value:m,onChange:R})),r(pt,null),r(bt,{label:"Height",value:p,onChange:z}),r(pt,null),r(Rt,{value:h,onChange:N})),it&&r(ct.default.Fragment,null,r(pt,null),r(xt,{formFactorType:"tooltip",position:f,onPositionChange:q,toolbarPosition:x})),nt&&!(b==="pin"&&a==="auto")&&r(ct.default.Fragment,null,r(pt,null),r(Dt,{label:"Offset",value:g,onChange:Z}))))};var yn=s.div`
  display: inline-flex;
  gap: 8px;
  padding: 8px;
  box-shadow: 0px 5px 12px rgba(0, 0, 0, 0.16);
  border-radius: 8px;
  border: 0.5px #dfdfe2 solid;
  z-index: ${Ct.Z_RECORDER};
  position: fixed;
  left: 0;
  right: 0;
  margin-inline: auto;
  width: fit-content;
  background: #fff;
  font-family: 'IBM Plex Sans', Helvetica, Arial, sans-serif;
  animation: ${({toolbarPosition:t,shouldAnimate:i})=>i?t==="top"?"fadeInFromTop":"fadeInFromBottom":"none"}
    0.5s ease-out forwards;

  ${({toolbarPosition:t})=>t==="top"?"top: 16px;":"bottom: 16px;"}

  @keyframes fadeInFromTop {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInFromBottom {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,We=()=>I.default.createElement("div",{style:{alignSelf:"stretch",paddingLeft:4,paddingRight:4,justifyContent:"center",alignItems:"center",gap:8,display:"flex"}},I.default.createElement("div",{style:{width:1,height:24,background:"#DFDFE2"}})),Xe=s.button`
  align-items: center;
  cursor: pointer;
  display: flex;
  height: 32px;
  padding: 8px 12px;
  align-items: center;
  border-radius: 4px;
  box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.08), 0px 1px 1px 0px rgba(0, 0, 0, 0.03);

  &:focus {
    box-shadow: '0px -1px 3px 0px rgba(0, 0, 0, 0.08) inset, 0px -1px 1px 0px rgba(0, 0, 0, 0.03) inset, 0px 0px 0px 3px rgba(39, 84, 238, 0.16)';
  }
`,Ue=s(Xe)`
  border: 1px solid #babbc0;
  background: #fff;
  color: #797c85;

  &:hover {
    border: 1px #8e9198 solid;
  }
`,xn=s(Xe)`
  background: #1e61f0;
  font-size: 14px;
  color: #fff;
  border: none;

  &:hover {
    background: #558df7;
  }
`,Ze=({state:t,handlers:i,derived:n,onDone:o,onCancel:e,onStartRecorder:a,onSelectorChange:d,showFormFactorOptions:p,showSelectorInput:m=!0})=>{let h=(0,I.useRef)(!1);ue();let{toolbarPosition:g}=t,{currentSelector:f}=n,{updateToolbarPosition:y}=i;return I.default.createElement(yn,{toolbarPosition:g,shouldAnimate:!h.current,ref:()=>{h.current=!0}},I.default.createElement(U,{content:g==="bottom"?"Move toolbar top":"Move toolbar bottom",placement:g==="bottom"?"top":"bottom"},I.default.createElement(Ue,{onClick:()=>y(g==="top"?"bottom":"top"),"aria-label":g==="bottom"?"Move toolbar to top":"Move toolbar to bottom"},g==="bottom"?I.default.createElement(de,null):I.default.createElement(ce,null))),m&&I.default.createElement(I.default.Fragment,null,I.default.createElement(We,null),I.default.createElement(Re,{selector:f,onChange:d,onStartRecorder:a,toolbarPosition:g})),p&&I.default.createElement(Kt,{state:t,handlers:i,derived:n}),I.default.createElement(We,null),I.default.createElement(Ue,{"data-testid":"engagement-toolbar-cancel",onClick:e},"Cancel"),I.default.createElement(xn,{"data-testid":"engagement-toolbar-done",onClick:o},"Save"))};var v=E(k());var Sn={selectors:[],strategy:"fallback",text:"",position:"append",width:{type:"auto",value:void 0},height:{type:"auto",value:void 0},alignment:"center",margin:{top:0,right:0,bottom:0,left:0},offset:{x:"0",y:"0"},markerPosition:"right",pinAlignment:"center",toolbarPosition:"bottom"};function qe(t,i,n){let o=t==null?void 0:t.formFactor,e=o==null?void 0:o.type,a=e==="card"||e==="pin"||e==="banner"||e==="modal"||e==="popover"||e==="checklist",d=e==="card",p=e==="pin"||e==="tooltip",m=e==="tooltip",h=e==="pin"&&!oe(t),g=(0,v.useMemo)(()=>{var l;if(i==="formFactor.anchor")return((l=o==null?void 0:o.anchorSelector)==null?void 0:l.selector)||(o==null?void 0:o.anchor);if(i==="formFactor.advanceTrigger"&&"advanceTrigger"in(o!=null?o:{}))return o==null?void 0:o.advanceTrigger},[i,o]),f=(0,v.useMemo)(()=>{var u,A,K,H,mt,gt,P,_,B,St,Nt,ft,j,S,G;let l={...Sn};if(g&&(l.selectors=[g]),o!=null&&o.anchorSelector&&(l.strategy=(u=o.anchorSelector.strategy)!=null?u:"fallback",l.text=(A=o.anchorSelector.text)!=null?A:""),a)if(e==="checklist"&&n)l.position=n;else if(o&&"position"in o&&o.position)l.position=o.position;else{let w={pin:"auto",card:"append",banner:"top",modal:"center",popover:"top-right",checklist:"bottomRight"};l.position=(K=w[e!=null?e:""])!=null?K:"append"}if(d&&(o==null?void 0:o.type)==="card"){let w=o;l.width=(H=w.cardWidth)!=null?H:{type:"auto",value:void 0},l.height=(mt=w.cardHeight)!=null?mt:{type:"auto",value:void 0},l.alignment=(gt=w.alignment)!=null?gt:"center",l.margin=(P=w.cardMargin)!=null?P:{top:0,right:0,bottom:0,left:0}}if(p){if((o==null?void 0:o.type)==="pin"){let w=o;l.offset=(_=w.offset)!=null?_:{x:"0",y:"0"}}else if((o==null?void 0:o.type)==="tooltip"){let w=o;l.offset=(Nt=(St=(B=w.marker)==null?void 0:B.positioning)==null?void 0:St.offset)!=null?Nt:{x:"0",y:"0"}}}if(m&&(o==null?void 0:o.type)==="tooltip"){let w=o;l.markerPosition=(S=(j=(ft=w.marker)==null?void 0:ft.positioning)==null?void 0:j.position)!=null?S:"right"}if(h&&(o==null?void 0:o.type)==="pin"){let w=o;l.pinAlignment=(G=w.alignment)!=null?G:"center"}return l},[g,o,a,d,p,m,h,e,n]),[y,x]=(0,v.useState)(f),L=(0,v.useCallback)(l=>{x(u=>{var H;let A=l[0],K=A!==void 0&&rt(A)?(H=A.text)!=null?H:"":u.text;return{...u,selectors:l,text:K}})},[]),c=(0,v.useCallback)(l=>{x(u=>({...u,selectors:[l]}))},[]),C=(0,v.useCallback)(l=>{x(u=>({...u,strategy:l}))},[]),F=(0,v.useCallback)(l=>{x(u=>({...u,text:l}))},[]),z=(0,v.useCallback)(l=>{x(u=>{if(h){let A;return l==="top"||l==="bottom"?A="left":A="top",{...u,position:l,pinAlignment:A}}return{...u,position:l}})},[h]),R=(0,v.useCallback)(l=>{x(u=>({...u,width:l}))},[]),N=(0,v.useCallback)(l=>{x(u=>({...u,height:l}))},[]),Z=(0,v.useCallback)(l=>{x(u=>({...u,alignment:l}))},[]),q=(0,v.useCallback)(l=>{x(u=>({...u,margin:l}))},[]),$=(0,v.useCallback)(l=>{x(u=>({...u,offset:l}))},[]),b=(0,v.useCallback)(l=>{x(u=>({...u,markerPosition:l}))},[]),M=(0,v.useCallback)(l=>{x(u=>({...u,pinAlignment:l}))},[]),ot=(0,v.useCallback)(l=>{x(u=>({...u,toolbarPosition:l}))},[]),nt=(0,v.useCallback)(()=>{x(f)},[f]),it=(0,v.useMemo)(()=>{let l=y.selectors[0];if(l)return rt(l)?l.selector:l},[y.selectors]),dt=(0,v.useMemo)(()=>({updateSelectors:L,updateSelector:c,updateStrategy:C,updateText:F,updatePosition:z,updateWidth:R,updateHeight:N,updateAlignment:Z,updateMargin:q,updateOffset:$,updateMarkerPosition:b,updatePinAlignment:M,updateToolbarPosition:ot,resetToInitial:nt}),[L,c,C,F,z,R,N,Z,q,$,b,M,ot,nt]),Q=(0,v.useMemo)(()=>({formFactorType:e,supportsPosition:a,supportsCardSettings:d,supportsOffset:p,supportsMarkerPosition:m,supportsPinAlignment:h,existingSelector:g,currentSelector:it}),[e,a,d,p,m,h,g,it]);return{state:y,handlers:dt,derived:Q}}var vn=()=>{var K,H,mt,gt;let[t,i]=D.default.useState(!1),n=(0,D.useCallback)(()=>{i(!0)},[]),o=Qt(),e=o.nudgeRecorderToolBar.experience,a=tt(ae),d=tt(se),p=tt(re),m=tt(ie),h=tt(pe),g=tt(le),f=(e==null?void 0:e.origin)==="preview",y=(K=e==null?void 0:e.stepIndex)!=null?K:0,x=(mt=(H=e==null?void 0:e.nudge)==null?void 0:H.steps)==null?void 0:mt[y],L=(gt=e==null?void 0:e.nudge)==null?void 0:gt.position,{state:c,handlers:C,derived:F}=qe(x,e==null?void 0:e.field,L),{supportsPosition:z,supportsCardSettings:R,supportsOffset:N,supportsMarkerPosition:Z,supportsPinAlignment:q,existingSelector:$,currentSelector:b}=F,M=(0,D.useCallback)(P=>({anchor:P,anchorSelector:{selector:P,text:c.strategy==="selector_only"?"":c.text,tag:"",attributes:{},strategy:c.strategy},...z?{position:c.position}:{},...R?{width:c.width,height:c.height,alignment:c.alignment,margin:c.margin}:{},...N?{offset:c.offset}:{},...Z?{markerPosition:c.markerPosition}:{},...q&&c.position!=="auto"?{pinAlignment:c.pinAlignment}:{}}),[z,R,N,Z,q,c]);(0,D.useEffect)(function(){if(!(e!=null&&e.nudge)){$||n();return}if(f){d(e.nudge,y),a(),p(e.nudge,y,{overrides:M(b!=null?b:"")});return}e.field==="formFactor.anchor"&&$&&(a(),p(e.nudge,y,{overrides:M($)})),$||n()},[]),(0,D.useEffect)(function(){if(!(e!=null&&e.nudge))return;if(f){a(),p(e.nudge,y,{overrides:M(b!=null?b:"")});return}let _=b&&ut(b),B=c.strategy!=="selector_only"&&c.text;!_&&!B||e.field==="formFactor.anchor"&&(a(),p(e.nudge,y,{overrides:M(b!=null?b:"")}))},[b,e==null?void 0:e.nudge,e==null?void 0:e.field,y,a,p,M,c.strategy,c.text,f]);let ot=P=>{if(C.updateSelector(P),(e==null?void 0:e.field)==="formFactor.anchor"&&(e!=null&&e.nudge)){a();let _=P&&ut(P),B=c.strategy!=="selector_only"&&c.text;(_||B)&&p(e.nudge,y,{overrides:M(P)})}},nt=P=>{if(C.updateSelectors(P),i(!1),(e==null?void 0:e.field)==="formFactor.anchor"&&(e!=null&&e.nudge)&&P[0]){a();let _=rt(P[0])?P[0].selector:P[0];p(e.nudge,e.stepIndex,{overrides:M(_)})}else Q(P)},it=()=>{Q(c.selectors)},dt=()=>{f?(a(),g(!1),m({resetToOriginalDebugNudge:!1,toStepIndex:y})):window.close()},Q=P=>{let _=["https://local.amplitude.com:3010/","https://apps.stag2.amplitude.com/","https://app.amplitude.com/","https://app.eu.amplitude.com/"],B=P[0],St=B?rt(B)?{...B,strategy:c.strategy,text:c.strategy==="selector_only"?"":c.text}:{selector:B,text:c.strategy==="selector_only"?"":c.text,tag:"",attributes:{},strategy:c.strategy}:{selector:"",text:"",tag:"",attributes:{},strategy:c.strategy},ft={message:"STOP_CLICK_RECORDER",data:{value:JSON.parse(JSON.stringify({anchor:St,...z?{position:c.position}:{},...F.formFactorType==="checklist"?{checklistPosition:c.position}:{},...R?{width:c.width,height:c.height,alignment:c.alignment,margin:c.margin}:{},...N?{offset:c.offset}:{},...Z?{markerPosition:c.markerPosition}:{},...q&&c.position!=="auto"?{pinAlignment:c.pinAlignment}:{}})),experience:{...JSON.parse(JSON.stringify(o.nudgeRecorderToolBar.experience))}}};if(f){let j=window.parent!==window?window.parent:window.opener;if(j)for(let S of _)j.postMessage(ft,S);if(a(),g(!1),e!=null&&e.nudge){let S=M(b!=null?b:""),G=[...e.nudge.steps],w={...S.anchor?{anchor:S.anchor,anchorSelector:S.anchorSelector}:{},...S.position!==void 0?{position:S.position}:{},...S.width?{cardWidth:S.width}:{},...S.height?{cardHeight:S.height}:{},...S.alignment?{alignment:S.alignment}:{},...S.margin?{cardMargin:S.margin}:{},...S.offset?{offset:S.offset}:{},...S.pinAlignment?{alignment:S.pinAlignment}:{}};if(F.formFactorType==="card")for(let Y=0;Y<G.length;Y++){let vt=G[Y];vt&&vt.formFactor.type==="card"&&(G[Y]={...vt,formFactor:{...vt.formFactor,...w}})}else{let Y=G[y];Y&&(G[y]={...Y,formFactor:{...Y.formFactor,...w}})}let Ke={...e.nudge,steps:G,...F.formFactorType==="checklist"&&S.position!==void 0?{position:S.position}:{}};h(Ke,y)}else m({resetToOriginalDebugNudge:!1,toStepIndex:y})}else{if(window.opener)for(let j of _)window.opener.postMessage(ft,j);window.close()}},l=ne(x),u=l||!(e!=null&&e.nudge),A=Le(e==null?void 0:e.field)||f&&!l;return D.default.createElement(D.default.Fragment,null,t&&D.default.createElement(Ae,{selectors:[],singleStep:!0,onSave:nt}),!t&&D.default.createElement(Ze,{state:c,handlers:C,derived:F,onDone:it,onCancel:dt,onStartRecorder:n,onSelectorChange:ot,showFormFactorOptions:A,showSelectorInput:u}))},Zr=vn;export{Zr as default};
