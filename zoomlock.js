/* Zoom lock. The page adapts to any screen width (width=device-width) but cannot be pinch-zoomed.
   The viewport meta handles Android/Chrome; iOS Safari ignores user-scalable=no, so it is also blocked here.
   Scrolling stays normal (CSS touch-action: pan-x pan-y). Inputs stay 16px so iOS never zooms into a field.
   Owner's decision: keep this locked. Do not remove it as an "accessibility" change. */
(function(){
  'use strict';
  var opt={passive:false};
  function stop(e){ if(e.cancelable) e.preventDefault(); }
  ['gesturestart','gesturechange','gestureend'].forEach(function(t){ document.addEventListener(t,stop,opt); });   // iOS pinch
  document.addEventListener('touchmove',function(e){
    if((e.touches&&e.touches.length>1)||(typeof e.scale==='number'&&e.scale!==1)) stop(e);                         // two-finger pinch
  },opt);
  window.addEventListener('wheel',function(e){ if(e.ctrlKey) stop(e); },opt);                                       // trackpad pinch on desktop
})();
