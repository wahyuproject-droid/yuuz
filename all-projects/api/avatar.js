// Resolve public YouTube avatar metadata only for the curated creator directory.
const allowed=new Set(["IShowSpeed","KaiCenat","MrBeastGaming","WindahBasudara","MiawAug","FrostDiamond","JessNoLimit","JonathanLiandi","ouraekooju","R7Tatsumaki","Xinnn","pascolkintil","DylandPROS","BUDI01Gaming","LuthfiHalimawan","AfifYulistian","PakGM","BeaconCream","pewdiepie","markiplier","dream","jacksepticeye","dantdm","Ninja","lazarbeam","VanossGaming","Mikecrack","TechnoGamerzOfficial","TotalGaming093","thedonato","elrubiusOMG","vegetta777","SSundee","Aphmau","TypicalGamer","kreekcraft"]);
const imageHosts=new Set(['yt3.googleusercontent.com','yt3.ggpht.com','yt3.google.com','lh3.googleusercontent.com']);
module.exports=async function handler(req,res){
  if(req.method!=='GET'&&req.method!=='HEAD'){res.setHeader('Allow','GET, HEAD');return res.status(405).end();}
  const handle=req.query.handle;
  if(typeof handle!=='string'||!allowed.has(handle)){return res.status(404).end();}
  try {
    const response=await fetch('https://www.youtube.com/@'+encodeURIComponent(handle),{headers:{'User-Agent':'Mozilla/5.0','Accept-Language':'en-US,en;q=0.8'},signal:AbortSignal.timeout(5500)});
    if(!response.ok)throw new Error('Channel unavailable');
    const html=await response.text();
    const tag=(html.match(/<meta\b[^>]*>/gi)||[]).find(x=>/\b(?:property|name)=["']og:image["']/i.test(x));
    const raw=tag&&tag.match(/\bcontent=["']([^"']+)["']/i)?.[1];
    if(!raw)throw new Error('No public avatar metadata');
    const image=new URL(raw.replace(/&amp;/g,'&'));
    if(image.protocol!=='https:'||!imageHosts.has(image.hostname))throw new Error('Unexpected image host');
    res.setHeader('Cache-Control','public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
    res.setHeader('Location',image.href);return res.status(302).end();
  } catch(e) {
    res.setHeader('Cache-Control','public, max-age=60, s-maxage=300');return res.status(404).end();
  }
};
