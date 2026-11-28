var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
window.diy = window.diy || {};
window.diy.context = window.diy.context || {};
window.diy.context.type = 'web';
window.diy.context.isLoggedIn = false;
window.diy.context.isPublicView = /publicview=1/.test(location.search);
window.diy.context.isMobilePreviewView = /mobilepreview=1/.test(location.search);

(function () {
    var loadResourcesInterval = setInterval(function () {
        if (typeof jQuery === 'undefined') {
            return;
        } else {
            clearInterval(loadResourcesInterval);
            if (location.search.indexOf('logincallout=1') != -1) {
                jQuery("<link/>", {
                    rel: "stylesheet",
                    type: "text/css",
                    href: jimdoData.cdnUrl + "s/css/web/logincallout.css?1780423091"
                }).appendTo("head");
                jQuery.getScript(webPath + 'cc/logincallout.php');
            }
        }
    }, 100);
}());


}

/*
     FILE ARCHIVED ON 17:58:11 Jun 02, 2026 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 17:58:17 Jun 02, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.445
  captures_list: 0.902
  exclusion.robots: 0.11
  exclusion.robots.policy: 0.097
  esindex: 0.015
  cdx.remote: 7.531
  LoadShardBlock: 154.871 (3)
  PetaboxLoader3.datanode: 117.592 (3)
  PetaboxLoader3.resolve: 34.778
  load_resource: 7.167
*/