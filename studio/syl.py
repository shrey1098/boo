import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import re,json,sys
EX=dict(boondi=2,laddoo=2,tuktuk=2,kanku=2,gudgud=2,ambi=2,everywhere=3,hiccup=2,everybody=4,somebody=3,something=2,everyone=3,every=2,warm=1,fire=1,fireflies=3,people=2,little=2,pile=1,smile=1,wobble=2,quietly=3,potato=3,blueberry=3,tomato=3,alarm=2,mango=2,banana=3,bananas=3,idea=3,area=3,shadow=2,shadows=2,monster=2,are=1,okay=2,umm=1,hmm=1,hmph=1,ouch=1,birthday=2,maybe=2,silly=2,trying=2,copying=3,hiding=2,giant=2,juice=1,socks=1,one=1,done=1,some=1,white=1,colour=2,named=1,closed=1,stopped=1,crossed=1,giggled=2,giggles=2,looked=1,saved=1,waved=1,hugged=1,forgot=2,crying=2,whoooa=1,whoa=1)
def syl(w):
  w=re.sub("[^a-z]",'',w.lower())
  if not w:return 0
  if w in EX:return EX[w]
  n=len(re.findall(r'[aeiouy]+',w))
  if w.endswith('e') and not w.endswith(('le','ee','ye')) and n>1:n-=1
  if w.endswith('es') and n>1 and not re.search('(s|x|z|ch|sh|c|g)es$',w):n-=1
  if w.endswith('ed') and n>1 and not re.search('[td]ed$',w):n-=1
  return max(1,n)
def count(t):return sum(syl(w) for w in re.sub(r'<[^>]+>',' ',t).split())
if __name__=='__main__':
  A=[]
  for n in sys.argv[1:]:
    for l in json.load(open(n+'.tl.json'))['L']:
      if l['text'] and l['who']!='H' and l.get('seg'):
        d=sum(e-s for s,e,_ in l['seg']);A.append((count(l['text'])/d,n,l['id'],l['who'],l['text'],round(d,2)))
  A.sort(reverse=True);print('average syllables a second',round(sum(a[0] for a in A)/len(A),2))
  for a in A[:16]:print('%.1f'%a[0],*a[1:])
