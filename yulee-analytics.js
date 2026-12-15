(function(){
'use strict';
if(window.__hsYuleeTracking)return;window.__hsYuleeTracking=true;
var id='G-SXWZ2Z96S9';
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
window.gtag('js',new Date());
window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
var tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(tag);
document.addEventListener('click',function(e){
 var a=e.target instanceof Element?e.target.closest('a[href]'):null;if(!a)return;
 var href=a.getAttribute('href')||'',event='';
 if(/^tel:/i.test(href))event='click_to_call';
 else if(/^sms:/i.test(href))event='click_to_text';
 else if(/^mailto:/i.test(href))event='contact_email_click';
 else{try{var dest=new URL(href,location.href);if(dest.hostname==='hydrosealpavers.com'&&dest.pathname.replace(/\/$/,'')==='/get-a-quote')event='request_quote_click';}catch(err){}}
 if(event)window.gtag('event',event,{page_path:location.pathname,site_domain:location.hostname,contact_method:event==='click_to_call'?'phone':event==='click_to_text'?'text':event==='contact_email_click'?'email':'quote_form',send_to:id});
},{capture:true,passive:true});
}());