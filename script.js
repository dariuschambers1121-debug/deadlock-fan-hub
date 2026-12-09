const $=id=>document.getElementById(id);
const saved=localStorage.getItem("theme");
if(saved){document.body.className=saved;}
const theme=$("theme");
if(theme){if(saved)theme.value=saved;
theme.addEventListener("change",()=>{document.body.className=theme.value;localStorage.setItem("theme",theme.value);$("themeMsg").textContent="Current theme: "+theme.value;});
$("size").addEventListener("input",e=>{document.body.style.fontSize=e.target.value+"px";});}
const quiz=$("quizForm");
if(quiz){quiz.addEventListener("submit",e=>{e.preventDefault();
const f=quiz.elements;let s=0;
if(f.q1.value==="a")s++;if(f.q2.value==="a")s++;if(f.q3.value==="a")s++;
$("result").textContent="You scored "+s+" / 3"+(s===3?" - Perfect!":"");});}
const cf=$("contactForm");
if(cf){cf.addEventListener("submit",e=>{e.preventDefault();$("thanks").textContent="Thanks, "+$("name").value+"! Message received.";cf.reset();});}