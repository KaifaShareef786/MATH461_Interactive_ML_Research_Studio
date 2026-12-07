
"use strict";

window.MLSim = (() => {
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  function regression({slope=2,intercept=1,noise=2,n=30}={}){
    const x=Array.from({length:n},(_,i)=>i/(n-1)*10);
    const y=x.map((v,i)=>slope*v+intercept+noise*Math.sin(i*12.9898)*.5);
    const xb=mean(x),yb=mean(y);
    const m=x.reduce((s,v,i)=>s+(v-xb)*(y[i]-yb),0)/x.reduce((s,v)=>s+(v-xb)**2,0);
    const b=yb-m*xb;
    const pred=x.map(v=>m*v+b);
    const mse=mean(y.map((v,i)=>(v-pred[i])**2));
    const sst=y.reduce((s,v)=>s+(v-yb)**2,0);
    const sse=y.reduce((s,v,i)=>s+(v-pred[i])**2,0);
    return {x,y,pred,m,b,mse,r2:sst===0?0:1-sse/sst};
  }

  function distance(a,b,metric="euclidean"){
    if(metric==="manhattan")return a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0);
    return Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  }

  function knn(points,query,k=3,metric="euclidean"){
    return points.map(p=>({...p,d:distance(p.x,query,metric)}))
      .sort((a,b)=>a.d-b.d).slice(0,clamp(k,1,points.length));
  }

  function kmeans(points,k=3,iterations=8){
    const centroids=Array.from({length:k},(_,i)=>({...points[Math.floor(i*points.length/k)]}));
    let assignments=[];
    for(let step=0;step<iterations;step++){
      assignments=points.map(p=>{
        const ds=centroids.map(c=>distance([p.x,p.y],[c.x,c.y]));
        return ds.indexOf(Math.min(...ds));
      });
      centroids.forEach((c,j)=>{
        const cluster=points.filter((p,i)=>assignments[i]===j);
        if(cluster.length){c.x=mean(cluster.map(p=>p.x));c.y=mean(cluster.map(p=>p.y));}
      });
    }
    const inertia=points.reduce((s,p,i)=>s+distance([p.x,p.y],[centroids[assignments[i]].x,centroids[assignments[i]].y])**2,0);
    return {centroids,assignments,inertia};
  }

  function sigmoid(z){return 1/(1+Math.exp(-clamp(z,-30,30)));}
  function logistic(x,w,b,threshold=.5){
    const probability=sigmoid(w*x+b);
    return {probability,prediction:probability>=threshold?1:0};
  }

  function gradientDescent({start=4,learningRate=.1,steps=20}={}){
    let w=start;const history=[];
    for(let i=0;i<steps;i++){
      const loss=(w-2)**2;
      history.push({step:i,weight:w,loss});
      w-=learningRate*2*(w-2);
    }
    return {weight:w,history,loss:(w-2)**2};
  }

  function metrics({tp,fp,fn,tn}){
    const total=tp+fp+fn+tn;
    return {
      accuracy:total?(tp+tn)/total:0,
      precision:tp+fp?tp/(tp+fp):0,
      recall:tp+fn?tp/(tp+fn):0,
      specificity:tn+fp?tn/(tn+fp):0,
      f1:2*tp/(2*tp+fp+fn||1)
    };
  }

  function minMax(value,min,max){
    if(max===min)throw new Error("Maximum and minimum cannot be equal.");
    return (value-min)/(max-min);
  }
  function zScore(value,mu,sigma){
    if(sigma<=0)throw new Error("Standard deviation must be positive.");
    return (value-mu)/sigma;
  }
  function split(size,trainPercent){
    const train=Math.floor(size*trainPercent/100);
    return {train,test:size-train};
  }
  function entropy(probabilities){
    return -probabilities.filter(p=>p>0).reduce((s,p)=>s+p*Math.log2(p),0);
  }
  function naiveBayesPosterior(prior,likelihood){
    const raw=prior.map((p,i)=>p*likelihood[i]);
    const total=raw.reduce((s,v)=>s+v,0);
    return total?raw.map(v=>v/total):raw;
  }
  function thresholdScores(scores,t){
    return scores.map(v=>v>=t?1:0);
  }

  return {regression,distance,knn,kmeans,sigmoid,logistic,gradientDescent,metrics,minMax,zScore,split,entropy,naiveBayesPosterior,thresholdScores,clamp};
})();
