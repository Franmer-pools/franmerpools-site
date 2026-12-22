(function(){
  'use strict';
  if (!window.FranmerIntegration?.enabled) return;
  var INIT_FLAG='__ymVisitQualityTracker_v1_initialized__';
  if(window[INIT_FLAG]) return;
  window[INIT_FLAG]=true;
  var DEFAULT_CONFIG={
    metrikaCounterId:113918669,
debug:false,
    goals:{engaged:'EngagedUser',interested:'InterestedUser',deepInterested:'DeepInterestedUser'},
    thresholds:{engaged:8,interested:16,deepInterested:25},
goalConditions:{
      engaged:{minActiveTimeMs:20000,minEventTypes:2,minMeaningfulActions:1,minContentSignals:1,maxSuspicionScore:7},
  interested:{minActiveTimeMs:60000,minEventTypes:4,minMeaningfulActions:3,minContentSignals:2,maxSuspicionScore:9},
      deepInterested:{minActiveTimeMs:120000,minEventTypes:5,minMeaningfulActions:5,minContentSignals:4,maxSuspicionScore:11}
},
weights:{
  active20s:1,active45s:2,active90s:3,scrollPause2:2,scrollPause4:2,depth30:1,depth60:2,depth85:1,scrollReturnUp:1,
      selection:1,copy:1,interactiveClick:1,inputFocus:1,inputStart:2,multipleBehaviorTypes:2,sessionNextPage:2,repeatVisit:3,longMeaningfulInteraction:2,
      quickBackground:-2,fastScrollNoPause:-3,scrollJump:-2,webdriverOrHeadless:-10,suspiciousUA:-5,longOpenNoActivity:-3,mechanicalPattern:-4,badGeometry:-2
},
    timers:{tickMs:1000,longMeaningfulInteractionMs:180000,noActivityPenaltyAfterMs:45000,quickBackgroundWindowMs:8000},
    scroll:{throttleMs:120,pauseDebounceMs:900,minPauseMs:700,fastSpeedPxPerMs:4,jumpDeltaPx:1200,jumpWindowMs:250,meaningfulReturnDeltaPx:80,maxRecentSpeeds:30},
    suspicious:{blockIfWebdriver:true,suspiciousUaPattern:/(headless|phantom|selenium|puppeteer|playwright|slimerjs|webdriver|node\.js)/i,penaltyLimits:{fastScrollNoPause:1,scrollJump:3,longOpenNoActivity:1,mechanicalPattern:2,quickBackground:1}},
    throttling:{pointerMoveMs:1200,mouseMoveMs:1200,keydownMs:250,clickMs:100,pointerDownMs:100,selectionMs:1200},
    behaviorLimits:{interactiveClick:5,inputFocus:3,inputStart:3,selection:3,copy:2,scrollReturnUp:3,sessionNextPage:2,multipleBehaviorTypes:1,longMeaningfulInteraction:1},
    repeatVisitWindowMs:1000*60*60*24*30,
    repeatVisitMinGapMs:1800000,
    dailyLimits:{perGoal:1},sessionLimits:{perGoal:1},
    storage:{ns:'__ym_vq__',dailyGoalsKey:'daily_goals',visitMetaKey:'visit_meta',visitHistoryKey:'visit_history',sessionGoalsKey:'session_goals',sessionPagesKey:'session_pages',sessionNavKey:'session_nav',sessionAliveKey:'session_alive'},
selectors:{interactive:"a,button,input,textarea,select,label,summary,details,[role='button'],[contenteditable='true']",inputLike:"input,textarea,select,[contenteditable='true']",expandable:"details,summary,[aria-expanded],[role='button']"}
  };
  var USER_CONFIG={
  "metrikaCounterId": 113918669,
  "debug": false,
  "goals": {
    "engaged": "EngagedUser",
    "interested": "InterestedUser",
    "deepInterested": "DeepInterestedUser"
  },
  "thresholds": {
    "engaged": 8,
    "interested": 16,
    "deepInterested": 25
  },
  "goalConditions": {
    "engaged": {
      "minActiveTimeMs": 20000,
      "minEventTypes": 2,
      "minMeaningfulActions": 1,
      "minContentSignals": 1,
      "maxSuspicionScore": 7
},
    "interested": {
      "minActiveTimeMs": 60000,
      "minEventTypes": 4,
      "minMeaningfulActions": 3,
      "minContentSignals": 2,
      "maxSuspicionScore": 9
},
    "deepInterested": {
      "minActiveTimeMs": 120000,
      "minEventTypes": 5,
      "minMeaningfulActions": 5,
      "minContentSignals": 4,
      "maxSuspicionScore": 11
}
  },
  "weights": {
    "active20s": 1,
    "active45s": 2,
    "active90s": 3,
    "scrollPause2": 2,
    "scrollPause4": 2,
    "depth30": 1,
    "depth60": 2,
    "depth85": 1,
    "scrollReturnUp": 1,
    "selection": 1,
"copy": 1,
    "interactiveClick": 1,
    "inputFocus": 1,
    "inputStart": 2,
    "multipleBehaviorTypes": 2,
    "sessionNextPage": 2,
    "repeatVisit": 3,
    "longMeaningfulInteraction": 2,
    "quickBackground": -2,
    "fastScrollNoPause": -3,
    "scrollJump": -2,
    "webdriverOrHeadless": -10,
    "suspiciousUA": -5,
    "longOpenNoActivity": -3,
    "mechanicalPattern": -4
  },
  "timers": {
"tickMs": 1000,
    "longMeaningfulInteractionMs": 180000,
    "noActivityPenaltyAfterMs": 45000,
    "quickBackgroundWindowMs": 8000
  },
  "scroll": {
    "throttleMs": 120,
    "pauseDebounceMs": 900,
    "minPauseMs": 700,
"fastSpeedPxPerMs": 4,
    "jumpDeltaPx": 1200,
    "jumpWindowMs": 250,
    "meaningfulReturnDeltaPx": 80,
    "maxRecentSpeeds": 30
  },
  "suspicious": {
    "blockIfWebdriver": true,
    "suspiciousUaPattern": "(headless|phantom|selenium|puppeteer|playwright|slimerjs|webdriver|node\\.js)",
    "penaltyLimits": {
      "fastScrollNoPause": 1,
      "scrollJump": 3,
      "longOpenNoActivity": 1,
      "mechanicalPattern": 2,
  "quickBackground": 1
}
  },
  "behaviorLimits": {
    "interactiveClick": 5,
    "inputFocus": 3,
    "inputStart": 3,
    "selection": 3,
"copy": 2,
    "scrollReturnUp": 3,
    "sessionNextPage": 2,
    "multipleBehaviorTypes": 1,
    "longMeaningfulInteraction": 1
  },
  "dailyLimits": {
    "perGoal": 1
  },
  "sessionLimits": {
    "perGoal": 1
  },
  "storage": {
"ns": "__ym_vq__",
    "dailyGoalsKey": "daily_goals",
    "visitMetaKey": "visit_meta",
    "visitHistoryKey": "visit_history",
    "sessionGoalsKey": "session_goals",
    "sessionPagesKey": "session_pages",
    "sessionNavKey": "session_nav"
  },
  "throttling": {
"pointerMoveMs": 1200,
    "mouseMoveMs": 1200,
    "keydownMs": 250,
    "clickMs": 100,
    "pointerDownMs": 100,
    "selectionMs": 1200
  },
  "repeatVisitWindowMs": 2592000000
};
  function isPlainObject(v){return !!v && Object.prototype.toString.call(v)==='[object Object]';}
  function deepMerge(base, ext){
var out = Array.isArray(base)?base.slice():Object.assign({}, base);
    if(!isPlainObject(ext)) return out;
    Object.keys(ext).forEach(function(k){
  var bv = out[k], ev = ext[k];
      if(isPlainObject(bv) && isPlainObject(ev)) out[k]=deepMerge(bv, ev);
  else out[k]=ev;
});
return out;
  }
  var CONFIG = deepMerge(DEFAULT_CONFIG, USER_CONFIG || {});
  if(!CONFIG.storage.sessionAliveKey) CONFIG.storage.sessionAliveKey='session_alive';
  if(typeof CONFIG.repeatVisitMinGapMs!=='number') CONFIG.repeatVisitMinGapMs=1800000;
  if(typeof CONFIG.suspicious.suspiciousUaPattern==='string'){
try{ CONFIG.suspicious.suspiciousUaPattern = new RegExp(CONFIG.suspicious.suspiciousUaPattern, 'i'); }catch(_){ CONFIG.suspicious.suspiciousUaPattern = DEFAULT_CONFIG.suspicious.suspiciousUaPattern; }
  }
  var GOAL_LEVEL={}; GOAL_LEVEL[CONFIG.goals.engaged]=1; GOAL_LEVEL[CONFIG.goals.interested]=2; GOAL_LEVEL[CONFIG.goals.deepInterested]=3;
  var state={initializedAt:Date.now(),eventsBound:false,historyHooked:false,persistedOnce:false,windowFocused:document.hasFocus?document.hasFocus():true,activeSince:null,activeAccumulatedMs:0,score:0,suspicionScore:0,blockedBySuspicion:false,severeSuspicionFlags:[],lastHumanSignalAt:Date.now(),lastInputAt:0,lastSelectionAt:0,eventTypes:new Set(),meaningfulActions:0,contentSignals:0,signalCounts:Object.create(null),lastScrollY:window.pageYOffset||0,lastScrollTs:Date.now(),scrollDownDistance:0,scrollUpAccum:0,scrollUpReturns:0,scrollPauseCount:0,scrollEventsInBurst:0,scrollDepthMax:0,recentScrollSpeeds:[],fastScrollStreak:0,lastScrollEventAt:0,currentUrl:location.href,navigationCount:0,ymMissingLogged:false};
  var inputFocusedElements=new WeakSet(),inputStartedElements=new WeakSet(),boundTimers={tick:null};
  function debugLog(){if(!CONFIG.debug)return;var a=Array.prototype.slice.call(arguments);a.unshift('[VQ]');try{console.log.apply(console,a);}catch(_){}}
  function now(){return Date.now();}
  function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
  function parse(raw,f){if(!raw||typeof raw!=='string')return f;try{return JSON.parse(raw);}catch(_){return f;}}
  function dump(v,f){try{return JSON.stringify(v);}catch(_){return f||'{}';}}
  function key(k){return CONFIG.storage.ns+':'+k;}
  // Keep per-page deduplication if browser storage is unavailable.
  var storageFallback={local:Object.create(null),session:Object.create(null)};
  function getStored(storage,fallback,k,f){try{return parse(storage.getItem(key(k)),f);}catch(_){return Object.prototype.hasOwnProperty.call(fallback,key(k))?fallback[key(k)]:f;}}
  function getL(k,f){try{return getStored(localStorage,storageFallback.local,k,f);}catch(_){return Object.prototype.hasOwnProperty.call(storageFallback.local,key(k))?storageFallback.local[key(k)]:f;}}
  function setL(k,v){storageFallback.local[key(k)]=v;try{localStorage.setItem(key(k),dump(v,'{}'));}catch(_){}}
  function getS(k,f){try{return getStored(sessionStorage,storageFallback.session,k,f);}catch(_){return Object.prototype.hasOwnProperty.call(storageFallback.session,key(k))?storageFallback.session[key(k)]:f;}}
  function setS(k,v){storageFallback.session[key(k)]=v;try{sessionStorage.setItem(key(k),dump(v,'{}'));}catch(_){}}
  function today(){var d=new Date(),y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),dd=String(d.getDate()).padStart(2,'0');return y+'-'+m+'-'+dd;}
  function throttle(fn,w){var last=0,t=null;return function(){var n=now(),rem=w-(n-last),ctx=this,args=arguments;if(rem<=0||rem>w){if(t){clearTimeout(t);t=null;}last=n;fn.apply(ctx,args);}else if(!t){t=setTimeout(function(){t=null;last=now();fn.apply(ctx,args);},rem);}};}
  function debounce(fn,w){var t=null;return function(){var ctx=this,args=arguments;if(t)clearTimeout(t);t=setTimeout(function(){t=null;fn.apply(ctx,args);},w);};}
  function activeMs(){return state.activeSince?state.activeAccumulatedMs+(now()-state.activeSince):state.activeAccumulatedMs;}
  function pageActive(){return !document.hidden && state.windowFocused;}
  function startActive(){if(state.activeSince||!pageActive())return;state.activeSince=now();}
  function pauseActive(){if(!state.activeSince)return;state.activeAccumulatedMs+=now()-state.activeSince;state.activeSince=null;}
  function resumeActive(){if(state.activeSince||!pageActive())return;state.activeSince=now();}
  function updateActiveTime(){return activeMs();}
  function incSig(k){state.signalCounts[k]=(state.signalCounts[k]||0)+1;}
  function sigCount(k){return state.signalCounts[k]||0;}
  function addMeaningful(){state.meaningfulActions+=1;}
  function addMeaningfulCapped(source,cap){var k='meaningful_'+source;if(sigCount(k)>=cap)return false;incSig(k);state.meaningfulActions+=1;return true;}
  function addContent(){state.contentSignals+=1;}
  function bucket(t){
    if(t==='pointermove'||t==='mousemove'||t==='pointerdown'||t==='touchstart') return 'pointer';
if(t==='click') return 'click';
if(t==='scroll') return 'scroll';
    if(t==='keydown'||t==='input'||t==='focusin') return 'keyboard';
    if(t==='selectionchange'||t==='copy') return 'content';
return t;
  }
  function addScore(points,reason,key,limit){var cap=typeof limit==='number'?limit:1;if(key&&sigCount(key)>=cap)return false;state.score+=points;if(points<0)state.suspicionScore+=Math.abs(points);if(key)incSig(key);debugLog('Score', (points>=0?'+':'')+points, 'total=',state.score,'reason=',reason);checkGoals();return true;}
  function regType(t){var b=state.eventTypes.size;state.eventTypes.add(t);if(state.eventTypes.size!==b&&state.eventTypes.size>=4){addScore(CONFIG.weights.multipleBehaviorTypes,'Multiple interaction types','multiple_behavior_types',CONFIG.behaviorLimits.multipleBehaviorTypes);}}
  function human(t){state.lastHumanSignalAt=now();regType(bucket(t));}
  function dailyState(){var d=today(),x=getL(CONFIG.storage.dailyGoalsKey,null);if(!x||x.day!==d){x={day:d,sent:{},highestLevel:0};setL(CONFIG.storage.dailyGoalsKey,x);}return x;}
  function setDaily(x){setL(CONFIG.storage.dailyGoalsKey,x);}
  function sessionState(){var x=getS(CONFIG.storage.sessionGoalsKey,null);if(!x){x={sent:{},highestLevel:0};setS(CONFIG.storage.sessionGoalsKey,x);}return x;}
  function setSession(x){setS(CONFIG.storage.sessionGoalsKey,x);}
  function canSend(goal){var lvl=GOAL_LEVEL[goal]||0;if(!lvl||state.blockedBySuspicion)return false;var s=sessionState(),d=dailyState();if((s.sent[goal]||0)>=CONFIG.sessionLimits.perGoal)return false;if((d.sent[goal]||0)>=CONFIG.dailyLimits.perGoal)return false;return true;}
  function markGoal(goal){var lvl=GOAL_LEVEL[goal]||0,s=sessionState(),d=dailyState();s.sent[goal]=(s.sent[goal]||0)+1;d.sent[goal]=(d.sent[goal]||0)+1;s.highestLevel=Math.max(s.highestLevel||0,lvl);d.highestLevel=Math.max(d.highestLevel||0,lvl);setSession(s);setDaily(d);}
  function sendGoal(goal){if(!canSend(goal))return false;if(typeof window.ym!=='function'){if(!state.ymMissingLogged){state.ymMissingLogged=true;debugLog('ym unavailable');}return false;}try{window.ym(CONFIG.metrikaCounterId,'reachGoal',goal);markGoal(goal);debugLog('Goal sent',goal);return true;}catch(err){debugLog('Goal send error',err&&err.message);return false;}}
  function evalSusp(){
    if(navigator.webdriver){state.blockedBySuspicion=!!CONFIG.suspicious.blockIfWebdriver;if(state.severeSuspicionFlags.indexOf('webdriver')===-1){state.severeSuspicionFlags.push('webdriver');addScore(CONFIG.weights.webdriverOrHeadless,'webdriver','webdriver_penalty',1);}}
var ua=navigator.userAgent||''; if(CONFIG.suspicious.suspiciousUaPattern.test(ua)) addScore(CONFIG.weights.suspiciousUA,'Suspicious UA','ua_penalty',1);
var iw=window.innerWidth||0,ih=window.innerHeight||0; if(iw===0||ih===0){var geo=typeof CONFIG.weights.badGeometry==='number'?CONFIG.weights.badGeometry:-2; addScore(geo,'Window geometry','geometry_penalty',1);}
var am=activeMs(),idle=now()-state.lastHumanSignalAt; if(am>CONFIG.timers.noActivityPenaltyAfterMs&&idle>CONFIG.timers.noActivityPenaltyAfterMs) addScore(CONFIG.weights.longOpenNoActivity,'Long open no activity','long_open_no_activity',CONFIG.suspicious.penaltyLimits.longOpenNoActivity);
    if(state.scrollDepthMax>=80&&state.scrollPauseCount===0&&state.fastScrollStreak>=3&&state.eventTypes.size<=2) addScore(CONFIG.weights.mechanicalPattern,'Mechanical pattern','mechanical_pattern',CONFIG.suspicious.penaltyLimits.mechanicalPattern);
  }
  function depthPct(){var doc=document.documentElement,body=document.body||{scrollHeight:0},st=window.pageYOffset||doc.scrollTop||body.scrollTop||0,vh=window.innerHeight||doc.clientHeight||1,full=Math.max(body.scrollHeight||0,doc.scrollHeight||0,vh);if(full<=vh+48)return 0;return clamp((st+vh)/full*100,0,100);}
  var onScrollPause = debounce(function(){if(state.scrollEventsInBurst<2){state.scrollEventsInBurst=0;return;}state.scrollEventsInBurst=0;state.scrollPauseCount+=1;addContent();if(state.scrollPauseCount===2)addScore(CONFIG.weights.scrollPause2,'2 scroll pauses','scroll_pause_2',1);if(state.scrollPauseCount===4)addScore(CONFIG.weights.scrollPause4,'4 scroll pauses','scroll_pause_4',1);},CONFIG.scroll.pauseDebounceMs);
  function handleScroll(){
var t=now(),y=window.pageYOffset||0;
    if(t-state.initializedAt<400){state.lastScrollY=y;state.lastScrollTs=t;return;}
human('scroll');
var dt=Math.max(1,t-state.lastScrollTs),dy=y-state.lastScrollY,abs=Math.abs(dy),speed=abs/dt;
state.lastScrollEventAt=t;
    state.scrollEventsInBurst+=1;
onScrollPause();
var d=depthPct();
    state.scrollDepthMax=Math.max(state.scrollDepthMax,d);
    if(state.scrollDepthMax>=30)addScore(CONFIG.weights.depth30,'Depth30','depth_30',1);
if(state.scrollDepthMax>=60)addScore(CONFIG.weights.depth60,'Depth60','depth_60',1);
    if(state.scrollDepthMax>=85)addScore(CONFIG.weights.depth85,'Depth85','depth_85',1);
    if(dy>0){state.scrollDownDistance+=dy;state.scrollUpAccum=0;}
else if(dy<0&&state.scrollDownDistance>CONFIG.scroll.meaningfulReturnDeltaPx){
      state.scrollUpAccum+=(-dy);
      if(state.scrollUpAccum>=CONFIG.scroll.meaningfulReturnDeltaPx){
        state.scrollUpReturns+=1;
        addScore(CONFIG.weights.scrollReturnUp,'Return up','scroll_return_up',CONFIG.behaviorLimits.scrollReturnUp);
        state.scrollDownDistance=0;
        state.scrollUpAccum=0;
  }
}
    if(speed>CONFIG.scroll.fastSpeedPxPerMs&&abs>200){state.fastScrollStreak+=1;if(state.fastScrollStreak>=2&&state.scrollPauseCount===0)addScore(CONFIG.weights.fastScrollNoPause,'Fast scroll no pause','fast_scroll_no_pause',CONFIG.suspicious.penaltyLimits.fastScrollNoPause);}
    else{state.fastScrollStreak=Math.max(0,state.fastScrollStreak-1);}
    if(abs>=CONFIG.scroll.jumpDeltaPx&&dt<=CONFIG.scroll.jumpWindowMs)addScore(CONFIG.weights.scrollJump,'Scroll jump','scroll_jump_penalty',CONFIG.suspicious.penaltyLimits.scrollJump);
    state.recentScrollSpeeds.push(speed);
    if(state.recentScrollSpeeds.length>CONFIG.scroll.maxRecentSpeeds)state.recentScrollSpeeds.shift();
    state.lastScrollY=y;
    state.lastScrollTs=t;
  }
  function closestSafe(el,sel){if(!el||!el.closest)return null;try{return el.closest(sel);}catch(_){return null;}}
  function handlePointerMove(){human('pointermove');}
  function handleMouseMove(){human('mousemove');}
  function handlePointerDown(){human('pointerdown');}
  function isTypingKey(e){if(!e)return false;if(e.ctrlKey||e.metaKey||e.altKey)return false;var k=e.key||'';return k.length===1;}
  function handleKeydown(e){human('keydown');if(isTypingKey(e))addMeaningfulCapped('keyboard',2);}
  function handleTouchStart(){human('touchstart');}
  function handleClick(e){human('click');var target=e&&e.target;var interactive=closestSafe(target,CONFIG.selectors.interactive);if(interactive){addMeaningfulCapped('click',8);addScore(CONFIG.weights.interactiveClick,'Interactive click','interactive_click',CONFIG.behaviorLimits.interactiveClick);}var expandable=closestSafe(target,CONFIG.selectors.expandable);if(expandable)addContent();}
  function handleSelectionChange(){var t=now();if(t-state.lastSelectionAt<CONFIG.throttling.selectionMs)return;var s='';try{s=(window.getSelection&&String(window.getSelection()))||'';}catch(_){s='';}s=(s||'').trim();if(s.length>=8){state.lastSelectionAt=t;human('selectionchange');addContent();addMeaningful();addScore(CONFIG.weights.selection,'Selection','selection',CONFIG.behaviorLimits.selection);}}
  function handleCopy(){human('copy');addContent();addMeaningful();addScore(CONFIG.weights.copy,'Copy','copy',CONFIG.behaviorLimits.copy);}
  function handleFocusIn(e){human('focusin');var target=e&&e.target;if(!target||!(target instanceof Element))return;var inputLike=closestSafe(target,CONFIG.selectors.inputLike);if(inputLike&&!inputFocusedElements.has(inputLike)){inputFocusedElements.add(inputLike);addMeaningful();addContent();addScore(CONFIG.weights.inputFocus,'Input focus','input_focus',CONFIG.behaviorLimits.inputFocus);}}
  function handleInput(e){human('input');var target=e&&e.target;if(!target||!(target instanceof Element))return;var inputLike=closestSafe(target,CONFIG.selectors.inputLike);if(!inputLike)return;var hasValue=false;if('value' in inputLike){hasValue=String(inputLike.value||'').trim().length>0;}else if(inputLike.isContentEditable){hasValue=String(inputLike.textContent||'').trim().length>0;}if(hasValue&&!inputStartedElements.has(inputLike)){inputStartedElements.add(inputLike);state.lastInputAt=now();addMeaningful();addContent();addScore(CONFIG.weights.inputStart,'Input start','input_start',CONFIG.behaviorLimits.inputStart);}}
  function handleVisibility(){if(document.hidden){pauseActive();var fromInit=now()-state.initializedAt,am=activeMs();if(fromInit<=CONFIG.timers.quickBackgroundWindowMs&&am<4000)addScore(CONFIG.weights.quickBackground,'Quick background','quick_background',CONFIG.suspicious.penaltyLimits.quickBackground);}else{resumeActive();}}
  function handleFocus(){state.windowFocused=true;resumeActive();}
  function handleBlur(){state.windowFocused=false;pauseActive();}
  function handlePageShow(e){if(e&&e.persisted){state.persistedOnce=false;resumeActive();}}
  function pageKey(href){try{var u=new URL(href,location.href);return u.origin+u.pathname;}catch(_){return String(href).split('#')[0].split('?')[0];}}
  function notePage(href){
var k=pageKey(href);
var nav=getS(CONFIG.storage.sessionNavKey,{urls:[]});
    if(!nav||!Array.isArray(nav.urls))nav={urls:[]};
    if(nav.urls.indexOf(k)===-1)nav.urls.push(k);
    setS(CONFIG.storage.sessionNavKey,nav);
    if(nav.urls.length>=2){
      addMeaningfulCapped('nav',2);
      addScore(CONFIG.weights.sessionNextPage,'Next page in session','session_next_page',CONFIG.behaviorLimits.sessionNextPage);
}
return nav.urls.length;
  }
  function handleNavigation(src){var url=location.href;if(pageKey(url)===pageKey(state.currentUrl))return;state.currentUrl=url;notePage(url);debugLog('Navigation',src,url);}
  function hookNav(){if(state.historyHooked)return;state.historyHooked=true;try{var p=history.pushState,r=history.replaceState;if(typeof p==='function'){history.pushState=function(){var ret=p.apply(this,arguments);handleNavigation('pushState');return ret;};}if(typeof r==='function'){history.replaceState=function(){var ret=r.apply(this,arguments);handleNavigation('replaceState');return ret;};}}catch(_){}window.addEventListener('popstate',function(){handleNavigation('popstate');});window.addEventListener('hashchange',function(){handleNavigation('hashchange');});}
  function milestones(){var a=activeMs();var t1=(CONFIG.goalConditions.engaged&&CONFIG.goalConditions.engaged.minActiveTimeMs)||20000;var t2=(CONFIG.goalConditions.interested&&CONFIG.goalConditions.interested.minActiveTimeMs)||60000;var t3=(CONFIG.goalConditions.deepInterested&&CONFIG.goalConditions.deepInterested.minActiveTimeMs)||120000;if(a>=t1)addScore(CONFIG.weights.active20s,'active t1','active_20s',1);if(a>=t2)addScore(CONFIG.weights.active45s,'active t2','active_45s',1);if(a>=t3)addScore(CONFIG.weights.active90s,'active t3','active_90s',1);if(a>=CONFIG.timers.longMeaningfulInteractionMs&&state.meaningfulActions>=4&&state.suspicionScore<=8)addScore(CONFIG.weights.longMeaningfulInteraction,'Long meaningful interaction','long_meaningful_interaction',CONFIG.behaviorLimits.longMeaningfulInteraction);}
  function meets(level){var c=CONFIG.goalConditions[level];if(!c)return false;var a=activeMs();if(a<c.minActiveTimeMs)return false;if(state.eventTypes.size<c.minEventTypes)return false;if((state.meaningfulActions||0)<(c.minMeaningfulActions||0))return false;if((state.contentSignals||0)<(c.minContentSignals||0))return false;if(state.suspicionScore>c.maxSuspicionScore)return false;if(state.blockedBySuspicion)return false;return true;}
  function checkGoals(){if(state.score>=CONFIG.thresholds.engaged&&meets('engaged'))sendGoal(CONFIG.goals.engaged);if(state.score>=CONFIG.thresholds.interested&&meets('interested'))sendGoal(CONFIG.goals.interested);if(state.score>=CONFIG.thresholds.deepInterested&&meets('deepInterested'))sendGoal(CONFIG.goals.deepInterested);}
  function persist(){if(state.persistedOnce)return;state.persistedOnce=true;var meta={lastVisitAt:now(),lastScore:state.score,lastActiveMs:activeMs(),lastEventTypes:Array.from(state.eventTypes),lastMeaningfulActions:state.meaningfulActions,lastContentSignals:state.contentSignals};setL(CONFIG.storage.visitMetaKey,meta);var h=getL(CONFIG.storage.visitHistoryKey,{visits:0,firstAt:now(),lastAt:0});h.visits=(h.visits||0)+1;h.lastAt=now();if(!h.firstAt)h.firstAt=now();setL(CONFIG.storage.visitHistoryKey,h);}
  function repeatVisit(){var aliveKey=(CONFIG.storage&&CONFIG.storage.sessionAliveKey)||'session_alive';if(getS(aliveKey,null))return;setS(aliveKey,{at:now()});var m=getL(CONFIG.storage.visitMetaKey,null);if(!m||!m.lastVisitAt)return;var d=now()-m.lastVisitAt;var minGap=typeof CONFIG.repeatVisitMinGapMs==='number'?CONFIG.repeatVisitMinGapMs:1800000;if(d>=minGap&&d<=CONFIG.repeatVisitWindowMs){addMeaningfulCapped('repeat',1);addScore(CONFIG.weights.repeatVisit,'Repeat visit','repeat_visit',1);}}
  function initPageDepth(){notePage(location.href);}
  function bind(){
    if(state.eventsBound)return;
    state.eventsBound=true;
    window.addEventListener('scroll',throttle(handleScroll,CONFIG.scroll.throttleMs),{passive:true});
    if(window.PointerEvent){window.addEventListener('pointermove',throttle(handlePointerMove,CONFIG.throttling.pointerMoveMs),{passive:true});}
    else{window.addEventListener('mousemove',throttle(handleMouseMove,CONFIG.throttling.mouseMoveMs),{passive:true});}
    window.addEventListener('click',throttle(handleClick,CONFIG.throttling.clickMs),{passive:true});
    window.addEventListener('pointerdown',throttle(handlePointerDown,CONFIG.throttling.pointerDownMs),{passive:true});
    window.addEventListener('keydown',throttle(handleKeydown,CONFIG.throttling.keydownMs),{passive:true});
    window.addEventListener('touchstart',handleTouchStart,{passive:true});
    document.addEventListener('selectionchange',handleSelectionChange,{passive:true});
document.addEventListener('copy',handleCopy,{passive:true});
    document.addEventListener('focusin',handleFocusIn,true);
    document.addEventListener('input',handleInput,{passive:true});
    document.addEventListener('visibilitychange',handleVisibility,{passive:true});
    window.addEventListener('focus',handleFocus,{passive:true});
    window.addEventListener('blur',handleBlur,{passive:true});
    window.addEventListener('beforeunload',persist,{passive:true});
    window.addEventListener('pagehide',persist,{passive:true});
    window.addEventListener('pageshow',handlePageShow,{passive:true});
  }
  function tick(){if(boundTimers.tick)return;boundTimers.tick=setInterval(function(){updateActiveTime();milestones();evalSusp();checkGoals();},CONFIG.timers.tickMs);}
  function init(){try{evalSusp();repeatVisit();initPageDepth();bind();hookNav();if(pageActive())startActive();tick();debugLog('Visit quality tracker initialized');}catch(err){debugLog('Init error',err&&err.message);}}
  init();
})();

