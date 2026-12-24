// Shared by the server layout (inline script) and the client hooks in dayNight.ts.
// Kept free of "use client" so the server can import the script string directly.

export const OVERRIDE_KEY = "theme-override";
export const DAY_START_HOUR = 7; // 7:00 AM
export const NIGHT_START_HOUR = 18; // 6:00 PM

// Runs in <head> before the page paints, so the page never flashes the wrong mode.
export const DAY_NIGHT_INIT_SCRIPT = `(function(){try{var o=sessionStorage.getItem("${OVERRIDE_KEY}");var h=new Date().getHours();document.documentElement.dataset.theme=(o==="day"||o==="night")?o:(h>=${DAY_START_HOUR}&&h<${NIGHT_START_HOUR}?"day":"night");}catch(e){}})();`;
