var e=document.querySelector("#thumbs"),t=document.querySelector("#largeImg");e.addEventListener("click",function(e){e.preventDefault(),"A"===e.target.tagName&&(t.src=e.target.href),"IMG"===e.target.tagName&&(t.src=e.target.parentElement.href),"LI"===e.target.tagName&&(t.src=e.target.querySelector("a").href)});
//# sourceMappingURL=index.31531a42.js.map
