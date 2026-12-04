(()=>{
 const audio=new Audio('assets/max-payne-theme.mp3');
 audio.loop=true;audio.volume=.25;audio.preload='none';
 const events=['click','touchend','keydown'];
 function cleanup(){events.forEach(type=>document.removeEventListener(type,play));}
 function play(){if(audio.error){cleanup();return;}audio.play().then(cleanup).catch(error=>{if(error.name==='NotSupportedError')cleanup();});}
 audio.addEventListener('error',cleanup);
 events.forEach(type=>document.addEventListener(type,play,{passive:true}));
 play();
})();
