
"use strict";

window.MLVisuals = (() => {
  const purple = "#8b7cff";
  const teal = "#36d9c5";
  const blue = "#56a8ff";
  const layoutBase = {
    paper_bgcolor:"rgba(0,0,0,0)",
    plot_bgcolor:"rgba(0,0,0,0)",
    font:{color:"#91a0ba",size:10},
    margin:{l:42,r:18,t:15,b:40},
    xaxis:{gridcolor:"rgba(145,160,186,.15)",zerolinecolor:"rgba(145,160,186,.2)"},
    yaxis:{gridcolor:"rgba(145,160,186,.15)",zerolinecolor:"rgba(145,160,186,.2)"}
  };
  const config={responsive:true,displaylogo:false,scrollZoom:true};

  function draw(id,traces,layout={}){
    const el=document.getElementById(id);
    if(el && window.Plotly){
      Plotly.newPlot(el,traces,{...layoutBase,...layout},config);
    }
  }
  function range(a,b,n){return Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));}
  function normalPoints(){
    return Array.from({length:45},(_,i)=>{
      const x=(i%9)-4 + Math.sin(i*2.4)*.5;
      const y=Math.floor(i/9)-2 + Math.cos(i*1.7)*.55;
      return {x,y};
    });
  }
  function render2D(){
    const x=range(-5,5,50);
    const y=x.map(v=>2*v+1+Math.sin(v*1.7)*1.5);
    draw("plotRegression",[
      {x,y,mode:"markers",type:"scatter",name:"Observations",marker:{color:teal,size:7}},
      {x:range(-5,5,60),y:range(-5,5,60).map(v=>2*v+1),mode:"lines",name:"Underlying line",line:{color:purple,width:3}}
    ],{xaxis:{title:"Feature x"},yaxis:{title:"Target y"},showlegend:true});

    const sx=range(-8,8,100),sig=v=>1/(1+Math.exp(-v));
    draw("plotSigmoid",[{x:sx,y:sx.map(sig),mode:"lines",line:{color:purple,width:3},name:"Sigmoid"}],
      {xaxis:{title:"Linear score z"},yaxis:{title:"Probability",range:[-.05,1.05]}});

    const p=normalPoints();
    draw("plotKnn",[
      {x:p.map(d=>d.x),y:p.map(d=>d.y),mode:"markers",type:"scatter",name:"Training points",marker:{color:p.map((d,i)=>i%2?blue:teal),size:9}},
      {x:[0],y:[0],mode:"markers",type:"scatter",name:"Query point",marker:{color:"#ff9e64",size:15,symbol:"x"}}
    ],{xaxis:{title:"Feature 1"},yaxis:{title:"Feature 2"},showlegend:true});

    const centers=[[-2,-1],[2,1],[0,3]];
    const colors=[purple,teal,blue];
    centers.forEach((c,k)=>{
      const pts=Array.from({length:18},(_,i)=>({x:c[0]+Math.sin(i*2.2)*.8,y:c[1]+Math.cos(i*1.8)*.8}));
      if(k===0)window.__kmPoints=[];
      window.__kmPoints.push(...pts.map(d=>({...d,k})));
    });
    draw("plotKmeans",colors.map((color,k)=>({
      x:window.__kmPoints.filter(d=>d.k===k).map(d=>d.x),
      y:window.__kmPoints.filter(d=>d.k===k).map(d=>d.y),
      mode:"markers",type:"scatter",name:`Cluster ${k+1}`,marker:{color,size:8}
    })),{xaxis:{title:"Feature 1"},yaxis:{title:"Feature 2"},showlegend:true});

    const pcx=range(-3,3,40);
    draw("plotPca",[
      {x:pcx,y:pcx.map(v=>.65*v+Math.sin(v*2)*.45),mode:"markers",name:"Projected observations",marker:{color:teal,size:7}},
      {x:[-3,3],y:[-1.95,1.95],mode:"lines",name:"PC1 direction",line:{color:purple,width:3}}
    ],{xaxis:{title:"Principal component 1"},yaxis:{title:"Principal component 2"},showlegend:true});

    const gd=range(-4,4,80);
    draw("plotGradient",[{x:gd,y:gd.map(v=>(v-1.5)**2),mode:"lines",name:"Loss function",line:{color:purple,width:3}},
      {x:[-2,0,1,1.35,1.48],y:[12.25,2.25,.25,.0225,.0004],mode:"markers+lines",name:"Optimization steps",marker:{color:teal,size:8}}]);

    const bx=range(-4,4,80);
    draw("plotBayes",[
      {x:bx,y:bx.map(v=>Math.exp(-((v+1.3)**2)/1.4)),mode:"lines",name:"Class A likelihood",line:{color:purple,width:3}},
      {x:bx,y:bx.map(v=>Math.exp(-((v-1.2)**2)/1.4)),mode:"lines",name:"Class B likelihood",line:{color:teal,width:3}}
    ],{showlegend:true,xaxis:{title:"Observed feature"},yaxis:{title:"Relative likelihood"}});

    const marginX=range(-4,4,30);
    draw("plotSvm",[
      {x:marginX,y:marginX.map(v=>v*.6+1),mode:"lines",name:"Decision boundary",line:{color:purple,width:3}},
      {x:marginX,y:marginX.map(v=>v*.6+2),mode:"lines",name:"Positive margin",line:{color:teal,dash:"dash"}},
      {x:marginX,y:marginX.map(v=>v*.6),mode:"lines",name:"Negative margin",line:{color:teal,dash:"dash"}},
      {x:[-2,-1,1,2],y:[-1,3,1,4],mode:"markers",name:"Support candidates",marker:{color:"#ff9e64",size:10}}
    ],{showlegend:true});

    const xx=[],yy=[],zz=[];
    for(let i=0;i<80;i++){const a=-3+i*6/79;xx.push(a);yy.push(Math.sin(a)*1.5);zz.push(a>0?1:0);}
    draw("plotBoundary",[
      {x:xx.filter((v,i)=>zz[i]===0),y:yy.filter((v,i)=>zz[i]===0),mode:"markers",name:"Class 0",marker:{color:blue,size:7}},
      {x:xx.filter((v,i)=>zz[i]===1),y:yy.filter((v,i)=>zz[i]===1),mode:"markers",name:"Class 1",marker:{color:teal,size:7}}
    ],{showlegend:true,xaxis:{title:"Feature x"},yaxis:{title:"Feature y"}});

    const votes=[1,0,1,1,0,1,1,0,1,1];
    draw("plotForest",[
      {x:votes.map((_,i)=>`Tree ${i+1}`),y:votes,mode:"markers",name:"Tree vote",marker:{color:votes.map(v=>v?teal:purple),size:12}},
      {x:["Ensemble"],y:[votes.filter(Boolean).length/votes.length],mode:"markers",name:"Mean vote",marker:{color:"#ff9e64",size:17,symbol:"diamond"}}
    ],{yaxis:{title:"Positive-class vote",range:[-.1,1.1]},showlegend:true});
  }

  function render3D(){
    const pts=Array.from({length:90},(_,i)=>{
      const t=i*.22,r=1.5+(i%11)*.07;
      return {x:r*Math.cos(t),y:r*Math.sin(t),z:.5*Math.sin(2*t)+i*.015,k:i%3};
    });
    const colors=[purple,teal,blue];
    draw("plot3dRegression",[{type:"surface",x:range(-3,3,20),y:range(-3,3,20),
      z:range(-3,3,20).map(y=>range(-3,3,20).map(x=>1.2*x-.7*y+2)),
      colorscale:[[0,"#263c72"],[.5,"#7566dd"],[1,"#43d4c0"]],opacity:.85,showscale:false}],
      {scene:{xaxis:{title:"Feature X"},yaxis:{title:"Feature Y"},zaxis:{title:"Predicted target"}}});

    draw("plot3dClusters",colors.map((color,k)=>({
      type:"scatter3d",mode:"markers",name:`Cluster ${k+1}`,
      x:pts.filter(p=>p.k===k).map(p=>p.x),
      y:pts.filter(p=>p.k===k).map(p=>p.y),
      z:pts.filter(p=>p.k===k).map(p=>p.z),
      marker:{size:4,color}
    })),{scene:{xaxis:{title:"Feature 1"},yaxis:{title:"Feature 2"},zaxis:{title:"Feature 3"}},showlegend:true});

    const pca=Array.from({length:60},(_,i)=>i);
    draw("plot3dPca",[{type:"scatter3d",mode:"markers",x:pca.map(i=>Math.sin(i)*2),
      y:pca.map(i=>Math.cos(i*.7)),z:pca.map(i=>i/30-1),
      marker:{size:4,color:pca,colorscale:"Viridis",showscale:true}}],
      {scene:{xaxis:{title:"PC1"},yaxis:{title:"PC2"},zaxis:{title:"PC3"}}});

    draw("plot3dSvm",[{type:"scatter3d",mode:"markers",x:[-2,-1,-2,2,1,2],y:[-1,-2,1,1,2,-1],z:[0,1,-1,1,0,2],
      marker:{size:7,color:[blue,blue,blue,teal,teal,teal]}}],
      {scene:{xaxis:{title:"Feature 1"},yaxis:{title:"Feature 2"},zaxis:{title:"Feature 3"}}});

    const roll=Array.from({length:160},(_,i)=>i/10);
    draw("plot3dManifold",[{type:"scatter3d",mode:"markers",x:roll.map(t=>t*Math.cos(t)),
      y:roll.map(t=>t*Math.sin(t)),z:roll.map(t=>t),
      marker:{size:3,color:roll,colorscale:"Turbo",showscale:true}}],
      {scene:{xaxis:{title:"X"},yaxis:{title:"Y"},zaxis:{title:"Manifold coordinate"}}});
  }

  function renderAll(){render2D();render3D();}
  return {renderAll,render2D,render3D};
})();
