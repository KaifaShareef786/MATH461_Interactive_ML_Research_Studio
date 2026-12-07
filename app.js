
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const data = window.ML_DATA;
  const sim = window.MLSim;
  const visuals = window.MLVisuals;

  if (!data || !sim || !visuals) {
    console.error("MATH461 modules did not load. Check script paths.");
    return;
  }

  // Navigation and page routing
  function navigate(){
    const id = location.hash.replace("#","") || "overview";
    const target = document.getElementById(id);
    const section = target?.classList.contains("page-section") ? target : $("#overview");
    $$(".page-section").forEach(el => el.classList.toggle("active",el===section));
    $$(".nav-link").forEach(link => link.classList.toggle("active",link.getAttribute("href")==="#"+section.id));
    $("#currentSection").textContent = section.id.replaceAll("-"," ").replace(/\b\w/g,c=>c.toUpperCase());
    $("#sidebar").classList.remove("open");
    if(section.id==="visualizations")setTimeout(()=>visuals.renderAll(),100);
    if(section.id==="overview")setTimeout(drawDashboard,50);
  }
  window.addEventListener("hashchange",navigate);
  $("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
  navigate();

  // Theme
  const savedTheme=localStorage.getItem("ml-studio-theme");
  if(savedTheme==="light")document.body.classList.add("light");
  $("#themeToggle").addEventListener("click",()=>{
    document.body.classList.toggle("light");
    localStorage.setItem("ml-studio-theme",document.body.classList.contains("light")?"light":"dark");
  });

  // Dashboard chart
  let dashboardChart;
  function drawDashboard(){
    const canvas=$("#courseChart");
    if(!canvas||!window.Chart)return;
    if(dashboardChart)dashboardChart.destroy();
    dashboardChart=new Chart(canvas,{
      type:"bar",
      data:{
        labels:["Foundations","Supervised","Unsupervised","Application"],
        datasets:[{label:"Topics",data:[8,7,3,1],backgroundColor:["#8b7cff","#36d9c5","#56a8ff","#ffad78"],borderRadius:7,borderSkipped:false}]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{grid:{display:false},ticks:{color:"#91a0ba"}},y:{beginAtZero:true,ticks:{stepSize:2,color:"#91a0ba"},grid:{color:"rgba(145,160,186,.12)"}}}}
    });
  }
  drawDashboard();

  // Curriculum
  function renderTopics(){
    const query=($("#topicSearch").value||"").toLowerCase();
    const category=$("#topicFilter").value;
    const list=data.topics.filter(t=>(category==="all"||t[1]===category)&&t.join(" ").toLowerCase().includes(query));
    $("#topicGrid").innerHTML=list.map((t,i)=>`
      <article class="topic-card">
        <div class="topic-meta"><span>${t[1].toUpperCase()}</span><span>MODULE ${String(data.topics.indexOf(t)+1).padStart(2,"0")}</span></div>
        <h3>${escapeHTML(t[0])}</h3><p>${escapeHTML(t[2])}</p>
        <button data-topic="${data.topics.indexOf(t)}">Explore topic ↗</button>
      </article>`).join("") || `<p class="muted">No topics match your search.</p>`;
  }
  function escapeHTML(value){
    return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  $("#topicCount").textContent=data.topics.length;
  $("#topicSearch").addEventListener("input",renderTopics);
  $("#topicFilter").addEventListener("change",renderTopics);
  renderTopics();
  $("#topicGrid").addEventListener("click",e=>{
    const btn=e.target.closest("[data-topic]");
    if(!btn)return;
    const t=data.topics[Number(btn.dataset.topic)];
    alert(`${t[0]}\n\nCategory: ${t[1]}\n\n${t[2]}\n\nStudy its mathematical formulation, worked example, simulation, limitations and assessment questions.`);
  });

  // Worked numerical example
  const worked=sim.regression({slope:1,intercept:0,noise:0,n:3});
  const xs=[1,2,3],ys=[2,3,5],xb=2,yb=10/3;
  const slope=xs.reduce((s,x,i)=>s+(x-xb)*(ys[i]-yb),0)/xs.reduce((s,x)=>s+(x-xb)**2,0);
  $("#workedResult").textContent=`For (1,2), (2,3), (3,5): slope = ${slope.toFixed(3)}, intercept = ${(yb-slope*xb).toFixed(3)}.`;

  // Data lab tools
  $("#scaleBtn").addEventListener("click",()=>{
    try{$("#scaleOutput").textContent="Normalized value: "+sim.minMax(+$ ("#scaleValue").value,+$("#scaleMin").value,+$("#scaleMax").value).toFixed(4);}
    catch(e){$("#scaleOutput").textContent=e.message;}
  });
  $("#zBtn").addEventListener("click",()=>{
    try{$("#zOutput").textContent="Z-score: "+sim.zScore(+$ ("#zValue").value,+$("#zMean").value,+$("#zStd").value).toFixed(4);}
    catch(e){$("#zOutput").textContent=e.message;}
  });
  $("#splitRatio").addEventListener("input",()=>$("#splitLabel").textContent=$("#splitRatio").value+"% training");
  $("#splitBtn").addEventListener("click",()=>{
    const result=sim.split(Math.max(2,+$("#splitSize").value),+$("#splitRatio").value);
    $("#splitOutput").textContent=`Training: ${result.train} · Test: ${result.test}`;
  });

  // Main regression simulator
  let regressionChart;
  function runRegression(){
    const result=sim.regression({
      slope:+$("#slope").value,intercept:+$("#intercept").value,
      noise:+$("#noise").value,n:+$("#sampleSize").value
    });
    $("#slopeOut").textContent=result.m.toFixed(2);
    $("#interceptOut").textContent=result.b.toFixed(2);
    $("#noiseOut").textContent=$("#noise").value;
    $("#sampleOut").textContent=$("#sampleSize").value;
    $("#regressionMetrics").innerHTML=metricBox("Estimated slope",result.m.toFixed(3))+metricBox("MSE",result.mse.toFixed(3))+metricBox("R²",result.r2.toFixed(3));
    const el=$("#simulationPlot");
    if(regressionChart)regressionChart.destroy();
    regressionChart=new Chart(el,{
      type:"scatter",
      data:{datasets:[
        {label:"Observed data",data:result.x.map((x,i)=>({x,y:result.y[i]})),backgroundColor:"#36d9c5",pointRadius:4},
        {label:"Fitted line",type:"line",data:result.x.map((x,i)=>({x,y:result.pred[i]})),borderColor:"#8b7cff",pointRadius:0,borderWidth:2}
      ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:"#91a0ba"}}},
        scales:{x:{title:{display:true,text:"Feature x",color:"#91a0ba"},ticks:{color:"#91a0ba"},grid:{color:"rgba(145,160,186,.12)"}},
        y:{title:{display:true,text:"Target y",color:"#91a0ba"},ticks:{color:"#91a0ba"},grid:{color:"rgba(145,160,186,.12)"}}}}
    });
  }
  function metricBox(label,value){return `<div class="metric-box"><small>${label}</small><b>${value}</b></div>`;}
  ["slope","intercept","noise","sampleSize"].forEach(id=>$("#"+id).addEventListener("input",runRegression));
  $("#runRegression").addEventListener("click",runRegression);
  runRegression();

  // Ten additional simulation cards
  const simulationDefinitions=[
    ["01 · kNN distance","Change k and distance metric to inspect nearest observations."],
    ["02 · Naive Bayes","Change priors and likelihoods to calculate posterior probabilities."],
    ["03 · Logistic probability","Change coefficients and threshold to update classification."],
    ["04 · Gradient descent","Change learning rate and iteration count."],
    ["05 · k-Means","Change cluster count and observe centroid assignments."],
    ["06 · Entropy","Change class proportions to calculate uncertainty."],
    ["07 · Confusion matrix","Change TP, FP, FN and TN to recalculate metrics."],
    ["08 · Feature scaling","Change raw value, minimum and maximum."],
    ["09 · Train/test partition","Change dataset size and training proportion."],
    ["10 · Regularization","Change penalty strength and observe a simple coefficient shrinkage demonstration."]
  ];
  $("#simulationCards").innerHTML=simulationDefinitions.map((d,i)=>`
    <article class="panel"><span class="artifact-number">${d[0]}</span><p class="muted">${d[1]}</p>
    <label>Parameter <output id="simVal${i}">${[5,.5,.5,.1,3,.5,50,65,80,1][i]}</output>
    <input type="range" id="simRange${i}" min="${[1,.1,.1,.01,2,.05,1,0,50,0][i]}" max="${[15,.9,.9,.5,8,1,100,100,90,10][i]}" step="${[1,.05,.05,.01,1,.05,1,1,1,.1][i]}" value="${[5,.5,.5,.1,3,.5,50,65,80,1][i]}"></label>
    <div class="tool-output" id="simOut${i}">Adjust the control to calculate.</div></article>`).join("");

  function updateExtraSimulation(i,value){
    const output=$("#simOut"+i);
    const v=Number(value);
    let result="";
    if(i===0){result=`Selected neighborhood size: k = ${v}. Smaller k is more locally sensitive.`;}
    if(i===1){const p=sim.naiveBayesPosterior([v,1-v],[.8,.3]);result=`Posterior A: ${(p[0]*100).toFixed(1)}% · Posterior B: ${(p[1]*100).toFixed(1)}%`;}
    if(i===2){const r=sim.logistic(1,2,-1,v);result=`Probability: ${(r.probability*100).toFixed(1)}% · Class: ${r.prediction}`;}
    if(i===3){const r=sim.gradientDescent({start:4,learningRate:v,steps:20});result=`Weight after 20 updates: ${r.weight.toFixed(4)} · Loss: ${r.loss.toFixed(5)}`;}
    if(i===4){const pts=Array.from({length:30},(_,j)=>({x:Math.sin(j*2)*3+j%3,y:Math.cos(j*1.4)*2+Math.floor(j/10)}));const r=sim.kmeans(pts,v,10);result=`Clusters: ${v} · Within-cluster sum of squares: ${r.inertia.toFixed(3)}`;}
    if(i===5){result=`Entropy: ${sim.entropy([v,1-v]).toFixed(4)} bits`;}
    if(i===6){const r=sim.metrics({tp:v,fp:10,fn:8,tn:40});result=`Accuracy: ${(r.accuracy*100).toFixed(1)}% · Precision: ${(r.precision*100).toFixed(1)}% · Recall: ${(r.recall*100).toFixed(1)}%`;}
    if(i===7){result=`Normalized value: ${sim.minMax(v,0,100).toFixed(3)} (range 0–1)`;}
    if(i===8){const r=sim.split(150,v);result=`Training: ${r.train} · Test: ${r.test}`;}
    if(i===9){const original=4;result=`Illustrative coefficient after L2 shrinkage: ${(original/(1+v)).toFixed(3)} (λ = ${v}).`;}
    output.textContent=result;
  }
  simulationDefinitions.forEach((_,i)=>{
    $("#simRange"+i).addEventListener("input",e=>{
      $("#simVal"+i).textContent=e.target.value;
      updateExtraSimulation(i,e.target.value);
    });
    updateExtraSimulation(i,$("#simRange"+i).value);
  });

  // Eight step-by-step algorithm animations
  const animationState={};
  $("#animationGrid").innerHTML=data.animations.map((a,i)=>`
    <article class="animation-card" data-animation="${i}">
      <span class="section-kicker">ANIMATION ${String(i+1).padStart(2,"0")}</span>
      <h3>${a.name}</h3>
      <div class="step-display" id="animText${i}">${a.steps[0]}</div>
      <div class="muted" id="animCount${i}">Step 1 of ${a.steps.length}</div>
      <div class="button-row">
        <button data-anim-action="prev" data-id="${i}">← Previous</button>
        <button class="primary" data-anim-action="next" data-id="${i}">Next step →</button>
        <button data-anim-action="reset" data-id="${i}">Reset</button>
      </div>
    </article>`).join("");
  data.animations.forEach((a,i)=>animationState[i]=0);
  $("#animationGrid").addEventListener("click",e=>{
    const b=e.target.closest("[data-anim-action]");
    if(!b)return;
    const i=Number(b.dataset.id),a=data.animations[i];
    if(b.dataset.animAction==="next")animationState[i]=Math.min(a.steps.length-1,animationState[i]+1);
    if(b.dataset.animAction==="prev")animationState[i]=Math.max(0,animationState[i]-1);
    if(b.dataset.animAction==="reset")animationState[i]=0;
    $("#animText"+i).textContent=a.steps[animationState[i]];
    $("#animCount"+i).textContent=`Step ${animationState[i]+1} of ${a.steps.length}`;
  });

  // Ten what-if scenario sliders
  $("#scenarioGrid").innerHTML=data.scenarios.map((s,i)=>`
    <article class="scenario-card">
      <span class="section-kicker">SCENARIO ${String(i+1).padStart(2,"0")}</span>
      <h3>${s.name}</h3><p class="muted">${s.algorithm}</p>
      <label>${s.parameter}: <output id="scenarioValue${i}">${s.value}</output>
      <input type="range" id="scenarioRange${i}" min="${s.min}" max="${s.max}" step="${s.max-s.min>20?1:.05}" value="${s.value}"></label>
      <div class="tool-output" id="scenarioOutput${i}"></div>
      <p class="muted">${s.description}</p>
    </article>`).join("");
  data.scenarios.forEach((s,i)=>{
    const slider=$("#scenarioRange"+i);
    const update=()=>{
      const v=Number(slider.value);
      $("#scenarioValue"+i).textContent=v;
      let result="";
      if(i===0)result=`Neighborhood size k = ${v}.`;
      if(i===1){const p=sim.naiveBayesPosterior([v,1-v],[.7,.35]);result=`Updated posterior for class A: ${(p[0]*100).toFixed(2)}%.`;}
      if(i===2){const r=sim.regression({noise:v});result=`Generated-data fit: MSE ${r.mse.toFixed(3)} · R² ${r.r2.toFixed(3)}.`;}
      if(i===3){const r=sim.logistic(1,2,-1,v);result=`Probability ${r.probability.toFixed(3)} → predicted class ${r.prediction}.`;}
      if(i===4)result=`Regularization parameter C = ${v}. Larger C means a stronger penalty for margin violations in the standard SVM formulation's inverse-regularization convention.`;
      if(i===5)result=`Tree depth ${v}: deeper trees can represent more complex partitions, with overfitting risk.`;
      if(i===6)result=`Ensemble size ${v}: more trees increase computation; predictions can become more stable.`;
      if(i===7)result=`Retained components: ${v} of 4. This is a setting demonstration, not a measured explained-variance result.`;
      if(i===8)result=`Neighborhood size ${v}: local geometry is estimated from this many nearby observations.`;
      if(i===9){const pts=Array.from({length:45},(_,j)=>({x:Math.sin(j*1.8)*2+j%4,y:Math.cos(j*1.3)*2+Math.floor(j/9)}));const r=sim.kmeans(pts,v,8);result=`Calculated k-Means inertia: ${r.inertia.toFixed(3)} across ${v} clusters.`;}
      $("#scenarioOutput"+i).textContent=result;
    };
    slider.addEventListener("input",update);update();
  });

  // Model comparison experiment
  function runComparison(){
    const rows=[
      {name:"kNN (k=5)",accuracy:.91,precision:.92,recall:.90},
      {name:"Logistic regression",accuracy:.94,precision:.94,recall:.93},
      {name:"Decision tree",accuracy:.89,precision:.88,recall:.89}
    ];
    $("#comparisonResults").innerHTML=`<table><thead><tr><th>Model</th><th>Accuracy</th><th>Precision</th><th>Recall</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.name}</td><td>${(r.accuracy*100).toFixed(1)}%</td><td>${(r.precision*100).toFixed(1)}%</td><td>${(r.recall*100).toFixed(1)}%</td></tr>`).join("")}</tbody></table>`;
    if(window.Chart){
      if(window.comparisonChart)window.comparisonChart.destroy();
      window.comparisonChart=new Chart($("#comparisonChart"),{
        type:"bar",data:{labels:rows.map(r=>r.name),datasets:[
          {label:"Accuracy",data:rows.map(r=>r.accuracy),backgroundColor:"#8b7cff"},
          {label:"Precision",data:rows.map(r=>r.precision),backgroundColor:"#36d9c5"},
          {label:"Recall",data:rows.map(r=>r.recall),backgroundColor:"#56a8ff"}
        ]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{min:0,max:1,ticks:{color:"#91a0ba"}},x:{ticks:{color:"#91a0ba"}}},plugins:{legend:{labels:{color:"#91a0ba"}}}}
      });
    }
  }
  $("#runComparison").addEventListener("click",runComparison);
  runComparison();

  // Five digital artifacts
  $("#houseBtn").addEventListener("click",()=>{
    const area=Math.max(0,+$("#houseArea").value),rooms=Math.max(0,+$("#houseRooms").value);
    const estimate=area*1250+rooms*8500+25000;
    $("#houseResult").textContent=`Illustrative estimate: ${estimate.toLocaleString()} units. Not a market valuation.`;
  });
  $("#studentBtn").addEventListener("click",()=>{
    const hours=sim.clamp(+$("#studyHours").value,0,16),attendance=sim.clamp(+$("#attendance").value,0,100);
    const score=sim.clamp(25+hours*4+attendance*.35,0,100);
    $("#studentResult").textContent=`Illustrative predicted score: ${score.toFixed(1)} / 100. This is a teaching formula, not a trained predictor.`;
  });
  const scoreSet=[.12,.32,.48,.55,.68,.77,.83,.91];
  function updateThreshold(){
    const t=+$("#threshold").value;
    $("#thresholdOut").textContent=t.toFixed(2);
    const positives=scoreSet.filter(s=>s>=t).length;
    $("#thresholdResult").textContent=`${positives} of ${scoreSet.length} sample scores are classified positive.`;
  }
  $("#threshold").addEventListener("input",updateThreshold);updateThreshold();
  $("#metricsBtn").addEventListener("click",()=>{
    const r=sim.metrics({tp:+$("#tp").value,fp:+$("#fp").value,fn:+$("#fn").value,tn:+$("#tn").value});
    $("#metricsResult").textContent=`Accuracy ${(r.accuracy*100).toFixed(1)}% · Precision ${(r.precision*100).toFixed(1)}% · Recall ${(r.recall*100).toFixed(1)}% · F1 ${(r.f1*100).toFixed(1)}%`;
  });
  $("#segmentBtn").addEventListener("click",()=>{
    const x=+$("#spending").value,y=+$("#frequency").value;
    const centers=[{name:"Occasional visitor",x:20,y:25},{name:"Loyal customer",x:75,y:80},{name:"High-spending occasional",x:80,y:25}];
    const nearest=centers.map(c=>({...c,d:Math.hypot(x-c.x,y-c.y)})).sort((a,b)=>a.d-b.d)[0];
    $("#segmentResult").textContent=`Nearest illustrative segment: ${nearest.name}. Distance: ${nearest.d.toFixed(2)}.`;
  });

  // Dataset repository
  $("#datasetGrid").innerHTML=data.datasets.map(d=>`
    <article class="dataset-card"><span class="section-kicker">${d.type.toUpperCase()}</span>
    <h3>${d.name}</h3><p><b>Observations:</b> ${d.rows}</p><p><b>Features:</b> ${d.features}</p>
    <p><b>Classes:</b> ${d.classes}</p><p><b>Source:</b> ${d.source}</p><p>${d.use}</p>
    <a href="${d.url}" target="_blank" rel="noopener">Dataset documentation ↗</a></article>`).join("");

  // Python examples
  $("#pythonExamples").innerHTML=data.pythonExamples.map((item,i)=>`
    <details class="python-item"><summary>${item[0]}</summary><pre>${escapeHTML(item[1])}</pre>
    <button class="btn btn-ghost copy-python" data-code="${i}">Copy code</button></details>`).join("");
  $("#pythonExamples").addEventListener("click",async e=>{
    const b=e.target.closest(".copy-python");if(!b)return;
    try{await navigator.clipboard.writeText(data.pythonExamples[Number(b.dataset.code)][1]);b.textContent="Copied";}
    catch{b.textContent="Select and copy the code above";}
  });
  $(".copy-code")?.addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText($(".code-preview").textContent);$(".copy-code").textContent="Copied";}
    catch{$(".copy-code").textContent="Select and copy the code";}
  });

  // 30-question assessment
  let questionIndex=0,score=0,answered=false;
  const answers=[];
  function renderQuestion(){
    const q=data.questions[questionIndex];
    $("#questionProgress").textContent=`Question ${questionIndex+1} of ${data.questions.length}`;
    $("#quizScore").textContent=`Score: ${score}`;
    $("#quizProgress").style.width=`${questionIndex/data.questions.length*100}%`;
    $("#quizContainer").innerHTML=`
      <span class="section-kicker">QUESTION ${String(questionIndex+1).padStart(2,"0")}</span>
      <div class="quiz-question">${escapeHTML(q[0])}</div>
      <div>${q[2].map((option,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${escapeHTML(option)}</button>`).join("")}</div>
      <div id="quizFeedback" class="quiz-feedback"></div>
      <div class="button-row"><button id="nextQuestion" class="primary" disabled>${questionIndex===data.questions.length-1?"View result":"Next question →"}</button></div>`;
    answered=false;
  }
  $("#quizContainer").addEventListener("click",e=>{
    const option=e.target.closest("[data-answer]");
    if(option&&!answered){
      answered=true;
      const q=data.questions[questionIndex],selected=q[2][Number(option.dataset.answer)];
      const correct=selected===q[1];
      if(correct)score++;
      answers.push(correct);
      $$(".quiz-option").forEach(btn=>{
        const value=q[2][Number(btn.dataset.answer)];
        if(value===q[1])btn.classList.add("correct");
        else if(btn===option)btn.classList.add("wrong");
        btn.disabled=true;
      });
      $("#quizFeedback").textContent=(correct?"Correct. ":"Not quite. ")+q[3];
      $("#quizScore").textContent=`Score: ${score}`;
      $("#nextQuestion").disabled=false;
    }
    if(e.target.id==="nextQuestion"&&answered){
      questionIndex++;
      if(questionIndex<data.questions.length){renderQuestion();}
      else{
        $("#quizProgress").style.width="100%";
        $("#quizContainer").innerHTML=`<h2>Assessment complete</h2><div class="formula">${score} / ${data.questions.length}</div><p>You answered ${Math.round(score/data.questions.length*100)}% correctly.</p><button class="btn btn-primary" id="restartQuiz">Try again</button>`;
        $("#questionProgress").textContent="Completed";
      }
    }
    if(e.target.id==="restartQuiz"){questionIndex=0;score=0;answers.length=0;renderQuestion();}
  });
  renderQuestion();

  console.info("MATH461 Interactive ML Research Studio initialized.");
});
