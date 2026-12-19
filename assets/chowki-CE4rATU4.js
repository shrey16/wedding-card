(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&c(n)}).observe(document,{childList:!0,subtree:!0});function h(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function c(e){if(e.ep)return;e.ep=!0;const t=h(e);fetch(e.href,t)}})();const l={whatsapp:"919825038044",message:`Hey! We’re excited to be part of this auspicious occasion and celebrate Shrey and Lakshita’s wedding with you! Please count us in.

Names: …
Total guests: …
Events we’ll attend: …`},p={tags:["15–16 Feb 2027","Kota, Rajasthan"],storyText:`My grandson Shrey is getting married! I can’t wait to welcome Lakshita into our family.

Come dance in Shrey’s baraat and bless them both as they begin their life together.

With love, Dadi`,customHashtag:"#ShreyWedsLakshita"},u={venue:"Hotel Menaal Residency, Kota",mapsLink:"https://www.google.com/maps/search/?api=1&query=Hotel+Menaal+Residency%2C+Bundi+Road%2C+Kota%2C+Rajasthan"},m=[{id:"haldi",date:"2027-02-15",desc:"Come put a little haldi on Shrey.",dressCode:"Dress Code: Light Pink",icon:"assets/events/haldi.webp",name:"Haldi Ceremony",time:"11:00"},{id:"mandha",date:"2027-02-15",desc:"Join us as we seek blessings for Shrey.",icon:"assets/events/custom_3.webp",name:"Mandha",time:"12:00"},{id:"sangeet",date:"2027-02-15",desc:"Come dance with both families.",icon:"assets/events/sangeet.webp",name:"Ring Ceremony & Ladies Sangeet",time:"19:00"},{id:"ghudchadhi",date:"2027-02-16",desc:"Join Shrey’s baraat and dance all the way!",icon:"assets/events/baraat.webp",name:"Ghudchadhi",time:"14:00"},{id:"pheras",date:"2027-02-16",desc:"Bless Shrey and Lakshita as they take their vows.",icon:"assets/events/pheras.webp",name:"Phere",time:"17:30"},{id:"reception",date:"2027-02-16",desc:"Join us in celebrating the newlyweds.",icon:"assets/events/reception.webp",name:"Reception",time:"20:30"}],g={photos:[{src:"photos/couple_1.jpg",caption:"Shrey & Lakshita"},{src:"photos/couple_2.jpg",caption:"Written in the Stars"},{src:"photos/couple_3.jpg",caption:"Pure Joy"},{src:"photos/couple_4.jpg",caption:"Shrey"}]},y=[{id:"venue",label:"Wedding Venue",value:`Hotel Menaal Residency
NH 12, Main Bundi Road
Girdharpura, Kota
Rajasthan`},{id:"dresscode",label:"Attire",value:"Haldi · Light Pink"},{id:"stay",label:"Your Hosts",value:`Smt. Madhu Bala Gupta
Pankaj Gupta & Pratibha Gupta`}],w={rsvp:l,story:p,couple:u,events:m,gallery:g,thingsToKnow:y},o=document.getElementById("mata-ki-chowki"),a=o.matches("main"),s=a?"../":"./",d=a?"h1":"h2";o.innerHTML=`
  <img class="chowki-lamp" src="${s}assets/others/event_3.webp" alt="">
  <img class="chowki-lamp right" src="${s}assets/others/event_3.webp" alt="">
  <div class="chowki-card ${a?"":"reveal-item"}">
    <img class="chowki-portrait" src="${s}assets/events/mata-rani.webp" alt="Mata Rani with her lion">
    <p class="chowki-blessing" lang="hi">॥ जय माता दी ॥</p>
    <${d} id="chowkiTitle">Mata Ki Chowki</${d}>
    <p class="chowki-welcome">Join the Gupta family as we seek Mata Rani’s blessings for Shrey and Lakshita.</p>
    <img class="chowki-rule" src="${s}assets/hero/border.webp" alt="">
    <time datetime="2027-01-30">Saturday, 30 January 2027</time>
    <dl>
      <div><dt>Dinner</dt><dd>7:30 PM</dd></div>
      <div><dt>Chowki</dt><dd>9 PM – Midnight</dd></div>
    </dl>
    <address>
      <strong>Party Plot, Antica Greens Society</strong>
      Behind the Mandir, near Jumapeer Phatak<br>
      Adipur, Gandhidham, Gujarat
    </address>
    <a class="chowki-map" target="_blank" rel="noopener noreferrer"
       href="https://www.google.com/maps/search/?api=1&query=Antica+Greens+Society%2C+near+Jumapeer+Phatak%2C+Adipur%2C+Gandhidham%2C+Gujarat">Open in Maps</a>
    <div class="chowki-links">
      ${a?'<a class="chowki-reply" target="_blank" rel="noopener noreferrer">RSVP on WhatsApp</a><a href="../">Wedding invitation</a>':'<a href="./mata-ki-chowki/">Open Chowki invitation</a>'}
    </div>
  </div>`;if(a){const r=`Jai Mata Di! We’re excited to join you for Mata Ki Chowki in Gandhidham on 30 January.

Names: …
Total guests: …`;o.querySelector(".chowki-reply").href=`https://wa.me/${w.rsvp.whatsapp}?text=${encodeURIComponent(r)}`}export{w as c};
